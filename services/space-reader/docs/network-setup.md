# Network setup

## Topology in use

All ESP32 boards (TX + 4× RX) join the **same home WiFi** (`Tman Kemuning_EXT`,
`192.168.0.0/24`). There is no dedicated CSI SoftAP in the current deployment.

- **TX** sends unicast flood packets round-robin to each RX IP (`SR_RX_IPS[]`)
- **Each board** forwards CSI lines via UDP to the Mac at `SR_MAC_IP:5566`
- **Mac** runs the FastAPI backend and receives UDP on port 5566

See [`reflash-and-operations.md`](reflash-and-operations.md) for the node IP
table and reflash checklist.

## Mac IP

```bash
./scripts/find-mac-ip.sh
# → e.g. 192.168.0.8
```

`flash-rx.sh` calls this and writes `SR_MAC_IP` into `_components/sr_udp.h`
before each build.

**If the Mac's DHCP lease changes, reflash every board** (TX included). Better:
pin a DHCP reservation for the Mac in the router admin UI.

## Mac backend vs Docker

| Component | Where it runs (Mac dev) | Port |
|-----------|-------------------------|------|
| FastAPI + UDP listener | **Mac host** (not Docker) | 8000 / 5566 UDP |
| CentaurOps web UI | Docker `web` | 8080 |
| nginx proxy | Docker | `/space-reader/` → `host.docker.internal:8000` |

Docker Desktop on macOS **does not reliably forward LAN UDP** into containers.
Always run:

```bash
docker compose stop space-reader
cd services/space-reader/backend && source .venv/bin/activate
uvicorn server:app --host 0.0.0.0 --port 8000
```

## Ports

| Port | Direction | What |
|------|-----------|------|
| 5566 | ESP → Mac (UDP) | CSI lines (`node_id=…,CSI_DATA,…`) |
| 8000 | Browser/Docker → Mac (HTTP/WS) | FastAPI + `/ws` |
| 8080 | Browser → Docker (HTTP) | Production web UI (`docker compose up web`) |
| 5173 | Browser → Mac (HTTP) | Vite dev (`npm run dev`) |

Allow `python3` through macOS firewall on first UDP bind.

## WiFi credentials

Source of truth: `firmware/ESP32-CSI-Tool/active_sta/sdkconfig.defaults`

After editing SSID/password:

```bash
cd firmware/ESP32-CSI-Tool/active_sta
idf.py reconfigure
```

Then reflash **all** boards. See [`reflash-and-operations.md`](reflash-and-operations.md).

`CONFIG_WIFI_CHANNEL=0` — follow the home AP channel. Dedicated CSI AP is
documented in [`replicating-nodes.md`](replicating-nodes.md) if needed later.

## Verifying connectivity

```bash
# 1. UDP (stop uvicorn first if port 5566 busy)
./scripts/udp-listen.sh

# 2. Backend health
curl -s http://127.0.0.1:8000/debug/nodes | python3 -m json.tool

# 3. Per-node ARP (optional)
arp -a | grep 192.168.0
```

Do **not** use `nc -ul 5566` for multi-node checks — it drops all but one sender.

## Dedicated CSI network (future)

If home WiFi noise is too high, see **"Adding a dedicated CSI network later"**
in [`replicating-nodes.md`](replicating-nodes.md). Shape A (bridged travel
router) is preferred so the Mac stays on home WiFi.
