# Architecture

## How the room "sees" you

WiFi RF signals bounce off everything in a room — walls, furniture,
people. When a human body moves, those bounces shift in phase and
amplitude across the ~64 OFDM subcarriers a WiFi packet carries. By
sampling many packets per second and watching how the **amplitude
vector** varies over a short window, we can detect motion without any
camera, microphone, or wearable.

That's the trick. Everything below is plumbing.

## Topology

```
┌────────────────────── Physical Space ─────────────────────┐
│                                                           │
│   [N1: TX]    [N2: RX]    [N3: RX]   [N4: RX]   [N5: RX]  │
│      │           │           │          │          │      │
│      └───────────┴───────────┴──────────┴──────────┘      │
│                              │                            │
│                WiFi (Channel 6, csi_mesh SSID)            │
│                              │                            │
└──────────────────────────────┼────────────────────────────┘
                               │
                  UDP packets (CSI lines, ~20 Hz × 4 RX)
                               │
                               ▼
┌─────────────── MacBook (localhost) ───────────────────────┐
│                                                           │
│   FastAPI (services/space-reader/backend, port 8000)      │
│   ├─ UDP listener   :5566  → per-node ring buffer         │
│   ├─ Motion scorer  variance over last 20 amplitude vecs  │
│   ├─ Localizer      weighted-centroid of node positions   │
│   └─ WebSocket /ws  5 Hz JSON: {scores, position, presence}│
│                              │                            │
│                              ▼                            │
│   React (CentaurOps platform, vite dev server :5173)      │
│   └─ /operations/space-reader  KPIs + per-node motion bars│
└───────────────────────────────────────────────────────────┘
```

## Data shape

Each RX node sends one UDP packet per CSI capture, formatted as:

```
node_id=rx_1,CSI_DATA,STA,<mac>,<rssi>,<rate>,<sig_mode>,...,[i0 q0 i1 q1 ... i63 q63]
```

The bracketed array is 128 signed ints — interleaved I/Q components for
64 OFDM subcarriers. The backend parses one line into:

```python
{"node": "rx_1", "rssi": -42, "amps": ndarray(shape=(64,))}
```

Motion score per node is `mean(std(amps_matrix, axis=0))` over the most
recent 20 samples — i.e., how much each subcarrier's amplitude has been
wobbling. A walking person typically produces scores >2.0; an empty room
hovers around 0.3–0.7.

## Position estimate

The localizer is intentionally naive: weighted centroid of the four RX
node positions, weighted by their motion scores. Walking past `rx_1`
pulls the estimate toward that corner. This isn't trilateration — it
won't give you accurate coordinates — but it answers "which corner of
the room is the person near?" which is what most BMS use cases need.

The five node `(x, y, z)` positions are hard-coded in
`backend/config.py`. **Update these once you have placed the boards in
their final positions** or every estimate will be wrong.

## Deviations from the spec

The reference spec (`/spec-service-room-detection.md`) describes a
single `server.py` containing parser, scorer, localizer, and WebSocket
broadcaster. We split it into `csi_parser.py`, `processor.py`,
`localizer.py`, and `config.py` so each piece is unit-testable and
roughly 60–100 lines.

We also placed the service under `services/space-reader/` rather than
`~/wifi-sensing/` so it lives inside the CentaurOps monorepo and the
frontend can be a new page (`/operations/space-reader`) in the existing
React app instead of a standalone Three.js page on port 8000.

Docker integration: the **web UI** runs in Docker (`:8080`); the **space-reader
backend must run on the Mac host** because Docker Desktop on macOS does not
reliably forward LAN UDP. nginx proxies `/space-reader/` →
`host.docker.internal:8000`. See [`network-setup.md`](network-setup.md) and
[`reflash-and-operations.md`](reflash-and-operations.md).

## Operations docs

- [`reflash-and-operations.md`](reflash-and-operations.md) — reflash, STALE RX, network changes
- [`flashing-runbook.md`](flashing-runbook.md) — flash commands
- [`replicating-nodes.md`](replicating-nodes.md) — add nodes, dedicated AP

## Remaining work

- Battery operation with 18650 shields
- Through-wall validation
- Pin DHCP reservations for all ESPs and Mac
