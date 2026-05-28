# space-reader

Detect human presence in a room using a 5-node WiFi CSI (Channel State
Information) sensing mesh built on ESP32-WROOM-32U boards. One TX node
floods unicast packets at ~100 Hz cycling through all 4 RX IPs; each RX
node extracts CSI from those packets, forwards it to a Mac over UDP, and a
FastAPI backend turns variance in the amplitude vectors into a per-node
motion score and a coarse position estimate. The React dashboard at
`/operations/space-reader` visualises live motion bars and a 3D room view.

Lives under `services/space-reader/` in the CentaurOps monorepo.

Full spec: [`docs/spec-service-room-detection.md`](docs/spec-service-room-detection.md)

## Quickstart (boards already flashed)

**On a Mac:** run the backend on the **host** (Docker UDP is unreliable):

```bash
docker compose stop space-reader
cd services/space-reader/backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --host 0.0.0.0 --port 8000
```

Full UI via Docker:

```bash
docker compose up -d web api db redis
# → http://localhost:8080/operations/space-reader
```

Verify all nodes:

```bash
curl -s http://127.0.0.1:8000/debug/nodes | python3 -m json.tool
# streaming_rx: ["rx_1","rx_2","rx_3","rx_4"]
```

Boards take ~20 s to join WiFi after power-on.

## Reflash / network change

See **[`docs/reflash-and-operations.md`](docs/reflash-and-operations.md)** — decision
tree for Mac IP changes, WiFi moves, STALE RX recovery, and mass reflash.

Quick single-board flash:

```bash
deactivate 2>/dev/null || true
source ~/.zshrc && get_idf
cd services/space-reader
./scripts/flash-rx.sh /dev/cu.usbserial-XXXX rx_1   # or rx_2…rx_4, tx
```

## Node inventory (typical DHCP)

| Node ID | Typical IP | Role |
|---------|------------|------|
| `tx` | `192.168.0.5` | Flood source |
| `rx_1` | `192.168.0.12` | RX corner 1 |
| `rx_2` | `192.168.0.6` | RX corner 2 |
| `rx_3` | `192.168.0.7` | RX corner 3 |
| `rx_4` | `192.168.0.9` | RX corner 4 |
| Mac | `192.168.0.8` | UDP sink + backend |

Pin DHCP reservations in the router when possible. After IP changes, update
`sockets_component.h` (`SR_RX_IPS[]`) and reflash TX.

## Layout

```
services/space-reader/
├── backend/          FastAPI + UDP listener + WebSocket broadcaster
├── firmware/ESP32-CSI-Tool/
│   └── _components/  sr_udp.h, sockets_component.h, csi_component.h
├── scripts/          setup-esp-idf, flash-rx, flash-tx, find-mac-ip
└── docs/             architecture, network, flashing, reflash guide
```

## Configuration

| Knob | Where |
|------|-------|
| Mac IP | `flash-rx.sh` → `SR_MAC_IP` |
| Node ID | flash script arg per board |
| RX flood IPs | `sockets_component.h` → `SR_RX_IPS[]` |
| WiFi | `active_sta/sdkconfig.defaults` |
| Presence threshold | env `PRESENCE_THRESHOLD` (default `0.12`) |
| Room / baseline | dashboard Calibration Wizard |

## Documentation

- [`docs/reflash-and-operations.md`](docs/reflash-and-operations.md) — **start here** for reflash / STALE / network changes
- [`docs/flashing-runbook.md`](docs/flashing-runbook.md) — step-by-step flash commands
- [`docs/network-setup.md`](docs/network-setup.md) — WiFi, Mac backend, ports
- [`docs/replicating-nodes.md`](docs/replicating-nodes.md) — add RXs, dedicated AP path
- [`docs/architecture.md`](docs/architecture.md) — data flow and design
