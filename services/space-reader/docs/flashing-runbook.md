# Flashing runbook

Step-by-step commands for the **current** 5-node mesh (all boards on home WiFi,
all running `active_sta`). For decision trees and STALE-RX recovery see
[`reflash-and-operations.md`](reflash-and-operations.md).

## Node inventory (lab)

| Node ID | Role | Typical IP | Notes |
|---------|------|------------|-------|
| `tx` | Flood source | `192.168.0.5` | Reflash with `tx` node id |
| `rx_1` | RX | `192.168.0.12` | Often `/dev/cu.usbserial-4` |
| `rx_2` | RX | `192.168.0.6` | |
| `rx_3` | RX | `192.168.0.7` | |
| `rx_4` | RX | `192.168.0.9` | `usbserial-0001` needs BOOT+EN for flash |

IPs are DHCP — update `sockets_component.h` if they change.

## 0. Prerequisites (one-time)

```bash
cd services/space-reader
./scripts/setup-esp-idf.sh
source ~/.zshrc && get_idf
idf.py --version    # ESP-IDF v5.1.x

cd firmware
git clone https://github.com/StevenMHernandez/ESP32-CSI-Tool.git
cd ..
```

## 1. Prepare shell

```bash
deactivate 2>/dev/null || true    # backend .venv breaks idf.py
source ~/.zshrc && get_idf
ls /dev/cu.usbserial-*            # note port for plugged board
./scripts/find-mac-ip.sh          # baked into firmware on flash
```

## 2. Flash one board

Connect **one** ESP at a time.

```bash
cd services/space-reader

# RX example
./scripts/flash-rx.sh /dev/cu.usbserial-4 rx_1

# TX — same script, node id tx
./scripts/flash-rx.sh /dev/cu.usbserial-XXXX tx
```

Repeat for `rx_2`, `rx_3`, `rx_4`.

The script:

1. Sets `SR_MAC_IP` and `SR_NODE_ID` in `_components/sr_udp.h`
2. Builds `firmware/ESP32-CSI-Tool/active_sta`
3. Flashes the board (no monitor unless `FLASH_MONITOR=1`)

## 3. After all RX IPs are known — flash TX

Ensure `firmware/ESP32-CSI-Tool/_components/sockets_component.h` lists every RX
IP in `SR_RX_IPS[]`, then:

```bash
./scripts/flash-rx.sh /dev/cu.usbserial-XXXX tx
```

## 4. Verify CSI → UDP

```bash
# Stop backend if running (needs port 5566)
./scripts/udp-listen.sh
```

Expect `node_id=rx_1`, `node_id=tx`, etc. at ~15–25 Hz each.

## 5. Verify backend

```bash
cd backend && source .venv/bin/activate
uvicorn server:app --host 0.0.0.0 --port 8000
```

```bash
curl -s http://127.0.0.1:8000/debug/nodes | python3 -m json.tool
```

## 6. Verify dashboard

```bash
# from repo root — web via Docker, backend on Mac host
docker compose up -d web api db redis
```

Open `http://localhost:8080/operations/space-reader`.

## Troubleshooting

**Wrong Python / `esp_idf_monitor` error** — deactivate `.venv`; flash scripts
strip it automatically.

**No `/dev/cu.usbserial-*`** — try another cable/port; install CH340 driver on
Apple Silicon if needed.

**RX_4 flash hangs** — manual BOOT+EN reset sequence during esptool connect.

**Board streams then goes STALE on laptop USB** — reflash (serial CSI disabled in
current firmware); use wall power in production. See
[`reflash-and-operations.md`](reflash-and-operations.md#rx-goes-stale-common).

**Backend empty `streaming_rx`** — run backend on Mac host, not Docker; reflash
if Mac IP changed.
