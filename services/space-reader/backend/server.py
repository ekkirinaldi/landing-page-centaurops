"""FastAPI app: UDP listener ingests CSI from RX nodes, WebSocket broadcasts state."""

from __future__ import annotations

import asyncio
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from typing import Deque

from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect

from calibration import (
    get_baseline,
    is_running as calibration_running,
    load_baseline,
    start_calibration,
    status_dict as calibration_status_dict,
)
from config import (
    BASELINE_DURATION_S,
    HTTP_PORT,
    NODES,
    PRESENCE_THRESHOLD,
    UDP_PORT,
    WINDOW,
    WS_UPDATE_HZ,
)
from csi_parser import ParsedCSI, parse_csi_line
from geometry import (
    RoomGeometry,
    apply_geometry_to_config,
    compute_nodes,
    load_geometry,
    save_geometry,
)
from localizer import estimate_position
from processor import all_motion_scores, all_raw_motion_scores

NODE_STALE_SEC = 3.0
EXPECTED_RX = ("rx_1", "rx_2", "rx_3", "rx_4")

buffers: dict[str, Deque[ParsedCSI]] = defaultdict(lambda: deque(maxlen=WINDOW))
last_seen: dict[str, float] = {}
last_source: dict[str, str] = {}
packet_counts: dict[str, int] = defaultdict(int)


class _CSIReceiver(asyncio.DatagramProtocol):
    def datagram_received(self, data: bytes, addr: tuple[str, int]) -> None:
        line = data.decode(errors="ignore").strip()
        parsed = parse_csi_line(line)
        if not parsed:
            return
        node = parsed["node"]
        buffers[node].append(parsed)
        last_seen[node] = time.time()
        last_source[node] = addr[0]
        packet_counts[node] += 1


def node_status_dict(now: float | None = None) -> dict[str, dict]:
    """Per-node streaming diagnostics for the dashboard."""
    now = now if now is not None else time.time()
    out: dict[str, dict] = {}
    for node in EXPECTED_RX:
        seen = last_seen.get(node)
        age_s = None if seen is None else max(0.0, now - seen)
        streaming = age_s is not None and age_s <= NODE_STALE_SEC
        out[node] = {
            "streaming": streaming,
            "last_seen_s_ago": round(age_s, 1) if age_s is not None else None,
            "source_ip": last_source.get(node),
            "buffer_len": len(buffers.get(node, ())),
            "packets_total": packet_counts.get(node, 0),
        }
    return out


def streaming_rx_nodes(now: float | None = None) -> list[str]:
    return [n for n, meta in node_status_dict(now).items() if meta["streaming"]]


async def udp_listener() -> None:
    loop = asyncio.get_running_loop()
    transport, _ = await loop.create_datagram_endpoint(
        _CSIReceiver,
        local_addr=("0.0.0.0", UDP_PORT),
    )
    try:
        await asyncio.Future()
    finally:
        transport.close()


@asynccontextmanager
async def lifespan(_: FastAPI):
    geom = load_geometry()
    apply_geometry_to_config(geom, compute_nodes(geom))
    load_baseline()
    task = asyncio.create_task(udp_listener())
    try:
        yield
    finally:
        task.cancel()
        try:
            await task
        except asyncio.CancelledError:
            pass


app = FastAPI(lifespan=lifespan, title="space-reader")


@app.get("/")
async def root() -> dict:
    now = time.time()
    return {
        "status": "running",
        "udp_port": UDP_PORT,
        "active_nodes": sorted(buffers.keys()),
        "streaming_rx": streaming_rx_nodes(now),
        "node_status": node_status_dict(now),
        "nodes": {nid: list(pos) for nid, pos in NODES.items()},
        "presence_threshold": PRESENCE_THRESHOLD,
    }


@app.get("/debug/nodes")
async def debug_nodes() -> dict:
    """Detailed UDP diagnostics — which RX boards are actually sending."""
    now = time.time()
    raw = all_raw_motion_scores(buffers)
    adjusted = all_motion_scores(buffers)
    return {
        "streaming_rx": streaming_rx_nodes(now),
        "expected_rx": list(EXPECTED_RX),
        "missing_rx": [n for n in EXPECTED_RX if not node_status_dict(now)[n]["streaming"]],
        "node_status": node_status_dict(now),
        "scores": {
            node: {
                "raw": round(raw.get(node, 0.0), 4),
                "adjusted": round(adjusted.get(node, 0.0), 4),
            }
            for node in EXPECTED_RX
        },
        "baseline": {k: round(v, 4) for k, v in get_baseline().items()},
        "presence_threshold": PRESENCE_THRESHOLD,
        "all_seen_nodes": {
            node: {
                "last_seen_s_ago": round(now - last_seen[node], 1),
                "source_ip": last_source.get(node),
                "buffer_len": len(buf),
                "packets_total": packet_counts.get(node, 0),
            }
            for node, buf in sorted(buffers.items())
            if node in last_seen
        },
    }


@app.get("/health")
async def health() -> dict:
    return {"ok": True}


@app.get("/calibrate/status")
async def calibrate_status() -> dict:
    return calibration_status_dict()


@app.get("/calibrate/geometry")
async def get_geometry() -> dict:
    geom = load_geometry()
    return geom.to_dict()


@app.post("/calibrate/geometry")
async def post_geometry(body: dict) -> dict:
    geom = RoomGeometry.from_dict(body)
    nodes = save_geometry(geom)
    apply_geometry_to_config(geom, nodes)
    return {"ok": True, **geom.to_dict()}


@app.post("/calibrate")
async def calibrate(duration_s: int = BASELINE_DURATION_S) -> dict:
    if calibration_running():
        return {"accepted": False, "status": calibration_status_dict()}

    streaming = streaming_rx_nodes()
    if not streaming:
        raise HTTPException(
            status_code=409,
            detail={
                "error": "no RX nodes streaming",
                "node_status": node_status_dict(),
            },
        )

    status = start_calibration(buffers, max(5, min(120, duration_s)))
    if status is None:
        return {"accepted": False, "status": calibration_status_dict()}
    return {"accepted": True, "status": status}


@app.websocket("/ws")
async def ws_endpoint(ws: WebSocket) -> None:
    await ws.accept()
    interval = 1.0 / WS_UPDATE_HZ
    try:
        while True:
            await asyncio.sleep(interval)
            scores = all_motion_scores(buffers)
            position = estimate_position(scores)
            await ws.send_json({
                "scores": scores,
                "raw_scores": all_raw_motion_scores(buffers),
                "position": position,
                "presence": any(s > PRESENCE_THRESHOLD for s in scores.values()),
                "active_nodes": sorted(buffers.keys()),
                "streaming_rx": streaming_rx_nodes(),
                "node_status": node_status_dict(),
                "calibration": calibration_status_dict(),
            })
    except WebSocketDisconnect:
        return


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=HTTP_PORT)
