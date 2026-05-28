"""Room geometry persistence and node position computation."""

from __future__ import annotations

import json
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, Tuple

from config import DEFAULT_NODES, NODES_PATH

Position = Tuple[float, float, float]

RX_IDS = ("rx_1", "rx_2", "rx_3", "rx_4")


@dataclass
class RoomGeometry:
    width_m: float = 4.0
    depth_m: float = 4.0
    height_m: float = 2.5
    wall_inset_m: float = 0.0
    sensor_height_m: float = 1.5
    distances_m: Dict[str, float] = field(default_factory=lambda: {
        "rx_1_rx_2": 4.0,
        "rx_2_rx_3": 4.0,
        "rx_3_rx_4": 4.0,
        "rx_4_rx_1": 4.0,
    })

    def to_dict(self) -> dict:
        return {
            "room": {
                "width_m": self.width_m,
                "depth_m": self.depth_m,
                "height_m": self.height_m,
                "wall_inset_m": self.wall_inset_m,
                "sensor_height_m": self.sensor_height_m,
            },
            "distances_m": dict(self.distances_m),
            "nodes": {nid: list(pos) for nid, pos in compute_nodes(self).items()},
        }

    @classmethod
    def from_dict(cls, data: dict) -> RoomGeometry:
        room = data.get("room", {})
        distances = data.get("distances_m") or _default_distances(
            float(room.get("width_m", 4.0)),
            float(room.get("depth_m", 4.0)),
            float(room.get("wall_inset_m", 0.0)),
        )
        return cls(
            width_m=float(room.get("width_m", 4.0)),
            depth_m=float(room.get("depth_m", 4.0)),
            height_m=float(room.get("height_m", 2.5)),
            wall_inset_m=float(room.get("wall_inset_m", 0.0)),
            sensor_height_m=float(room.get("sensor_height_m", 1.5)),
            distances_m={k: float(v) for k, v in distances.items()},
        )


def _default_distances(width_m: float, depth_m: float, inset_m: float) -> Dict[str, float]:
    span_w = max(0.5, width_m - 2 * inset_m)
    span_d = max(0.5, depth_m - 2 * inset_m)
    return {
        "rx_1_rx_2": span_w,
        "rx_2_rx_3": span_d,
        "rx_3_rx_4": span_w,
        "rx_4_rx_1": span_d,
    }


def compute_nodes(geom: RoomGeometry) -> Dict[str, Position]:
    """Place RX nodes on a rectangular path; TX at the centroid."""
    inset = geom.wall_inset_m
    # Keep sensors inside the room volume (wizard may save height < sensor mount).
    h = min(geom.sensor_height_m, max(0.1, geom.height_m * 0.95))
    d = geom.distances_m
    d12 = d.get("rx_1_rx_2", geom.width_m - 2 * inset)
    d23 = d.get("rx_2_rx_3", geom.depth_m - 2 * inset)
    d41 = d.get("rx_4_rx_1", d23)

    rx_1: Position = (inset, inset, h)
    rx_2: Position = (inset + d12, inset, h)
    rx_3: Position = (inset + d12, inset + d23, h)
    rx_4: Position = (inset, inset + d41, h)
    tx: Position = ((rx_1[0] + rx_3[0]) / 2, (rx_1[1] + rx_3[1]) / 2, h)

    return {
        "rx_1": rx_1,
        "rx_2": rx_2,
        "rx_3": rx_3,
        "rx_4": rx_4,
        "tx": tx,
    }


def load_geometry() -> RoomGeometry:
    if not NODES_PATH.exists():
        return RoomGeometry()
    try:
        raw = json.loads(NODES_PATH.read_text())
        if "room" in raw or "distances_m" in raw:
            return RoomGeometry.from_dict(raw)
        # Legacy nodes-only file
        nodes = {k: tuple(v) for k, v in raw.items()}
        return _geometry_from_nodes(nodes)
    except (OSError, json.JSONDecodeError, ValueError, TypeError) as exc:
        print(f"[geometry] ignoring malformed nodes.json: {exc}")
        return RoomGeometry()


def _geometry_from_nodes(nodes: Dict[str, tuple]) -> RoomGeometry:
    rx_1 = nodes.get("rx_1", DEFAULT_NODES["rx_1"])
    rx_2 = nodes.get("rx_2", DEFAULT_NODES["rx_2"])
    rx_3 = nodes.get("rx_3", DEFAULT_NODES["rx_3"])
    rx_4 = nodes.get("rx_4", DEFAULT_NODES["rx_4"])
    width = max(rx_2[0], rx_3[0], 4.0)
    depth = max(rx_3[1], rx_4[1], 4.0)
    geom = RoomGeometry(
        width_m=width,
        depth_m=depth,
        sensor_height_m=rx_1[2] if len(rx_1) > 2 else 1.5,
        distances_m={
            "rx_1_rx_2": abs(rx_2[0] - rx_1[0]),
            "rx_2_rx_3": abs(rx_3[1] - rx_2[1]),
            "rx_3_rx_4": abs(rx_3[0] - rx_4[0]),
            "rx_4_rx_1": abs(rx_4[1] - rx_1[1]),
        },
    )
    return geom


def save_geometry(geom: RoomGeometry) -> Dict[str, Position]:
    nodes = compute_nodes(geom)
    payload = {
        **geom.to_dict(),
        "recorded_at": time.time(),
    }
    NODES_PATH.write_text(json.dumps(payload, indent=2))
    return nodes


def apply_geometry_to_config(geom: RoomGeometry, nodes: Dict[str, Position]) -> None:
    import config

    config.NODES.clear()
    config.NODES.update(nodes)
    config.ROOM_GEOMETRY = geom
