# Reflash and operations guide

Operational reference for keeping the 5-node CSI mesh running after network
changes, board swaps, or the common **RX goes STALE** failure. Read this before
re-flashing from scratch.

Related docs:

- [`flashing-runbook.md`](flashing-runbook.md) — step-by-step flash commands
- [`network-setup.md`](network-setup.md) — WiFi, ports, Mac backend
- [`replicating-nodes.md`](replicating-nodes.md) — adding RXs, dedicated AP path

---

## Current topology (home WiFi)

All boards join **`Tman Kemuning_EXT`** on `192.168.0.0/24`. There is no
SoftAP — TX and RX all run `active_sta` firmware.

| Node ID | Role | Typical IP* | USB port (lab) |
|---------|------|-------------|----------------|
| `tx` | Unicast flood source (~100 Hz, round-robin) | `192.168.0.5` | wall power |
| `rx_1` | RX corner 1 | `192.168.0.12` | `/dev/cu.usbserial-4` |
| `rx_2` | RX corner 2 | `192.168.0.6` | wall power |
| `rx_3` | RX corner 3 | `192.168.0.7` | wall power |
| `rx_4` | RX corner 4 | `192.168.0.9` | wall power |
| Mac | UDP sink + FastAPI | `192.168.0.8` | — |

\*DHCP — pin reservations in the router when possible. If an IP changes, see
below.

**Data path:** TX cycles unicast packets to each IP in `SR_RX_IPS[]` → each RX
extracts CSI → UDP to `SR_MAC_IP:5566` with `node_id=<id>,` prefix → Mac backend
→ WebSocket → dashboard.

---

## Mac backend (do this every session)

Docker on macOS **does not** reliably receive LAN UDP. Run the backend on the
**Mac host**:

```bash
docker compose stop space-reader    # avoid port 5566 conflict
cd services/space-reader/backend
source .venv/bin/activate
uvicorn server:app --host 0.0.0.0 --port 8000
```

Full stack UI: `http://localhost:8080` (Docker web + nginx → host backend).

Health check:

```bash
curl -s http://127.0.0.1:8000/debug/nodes | python3 -m json.tool
```

Good: `"streaming_rx": ["rx_1","rx_2","rx_3","rx_4"]`, each `last_seen_s_ago` ≤ 3.

---

## When to reflash what

```
                    ┌─────────────────────────────────────┐
                    │ What changed?                       │
                    └─────────────────┬───────────────────┘
                                      │
          ┌───────────────────────────┼───────────────────────────┐
          ▼                           ▼                           ▼
   Mac IP only              RX IP(s) changed              WiFi SSID/password
          │                           │                           │
          ▼                           ▼                           ▼
 Reflash ALL boards          Edit SR_RX_IPS[] in          Edit sdkconfig.defaults
 (tx + rx_1…rx_4)           sockets_component.h          + idf.py reconfigure
 flash-rx.sh each           Reflash TX (tx)              Reflash ALL boards
                            Reflash moved RX if needed
          │
          ▼
   One RX STALE, others OK
          │
          ▼
 Reflash that RX only (see “RX goes STALE” below)
```

| Change | Edit | Reflash |
|--------|------|---------|
| Mac got new DHCP IP | — (`flash-rx.sh` sets `SR_MAC_IP`) | **All** boards |
| One RX got new IP | `sockets_component.h` → `SR_RX_IPS[]` | **TX** + that **RX** |
| WiFi network | `active_sta/sdkconfig.defaults` | **All** boards |
| Replace / corrupt one board | — | That board only (`rx_N` or `tx`) |
| Firmware fix (CSI/UDP) | pull latest repo | **All** boards (or affected RXs) |

---

## Standard reflash procedure

### 0. One-time prerequisites

```bash
cd services/space-reader
./scripts/setup-esp-idf.sh          # once
source ~/.zshrc && get_idf
cd firmware && git clone https://github.com/StevenMHernandez/ESP32-CSI-Tool.git
```

### 1. Find USB port

```bash
ls /dev/cu.usbserial-* /dev/cu.usbmodem-* 2>/dev/null
```

Only one board connected at a time avoids flashing the wrong node.

### 2. Deactivate Python venv

`idf.py` breaks if the backend `.venv` is on `PATH`:

```bash
deactivate 2>/dev/null || true
```

Flash scripts handle this automatically.

### 3. Flash each board

```bash
cd services/space-reader
MAC_IP=$(./scripts/find-mac-ip.sh) && echo "Mac IP: $MAC_IP"

# RX (repeat per board, swap port + node id)
./scripts/flash-rx.sh /dev/cu.usbserial-4 rx_1
./scripts/flash-rx.sh /dev/cu.usbserial-XXXX rx_2
# … rx_3, rx_4

# TX — same firmware, node id tx
./scripts/flash-rx.sh /dev/cu.usbserial-XXXX tx
```

Optional serial monitor: `FLASH_MONITOR=1 ./scripts/flash-rx.sh …`

### 4. After changing RX IPs — update TX flood list

Edit `firmware/ESP32-CSI-Tool/_components/sockets_component.h`:

```c
static const char *SR_RX_IPS[] = {
    "192.168.0.12",   // rx_1
    "192.168.0.6",    // rx_2
    "192.168.0.7",    // rx_3
    "192.168.0.9",    // rx_4
};
```

Then reflash **TX only** (`./scripts/flash-rx.sh … tx`).

### 5. After WiFi change

Edit `firmware/ESP32-CSI-Tool/active_sta/sdkconfig.defaults`:

```
CONFIG_ESP_WIFI_SSID="YourSSID"
CONFIG_ESP_WIFI_PASSWORD="yourpassword"
```

Then **every** board:

```bash
cd firmware/ESP32-CSI-Tool/active_sta
idf.py reconfigure    # required — sdkconfig is sticky
cd ../../..
./scripts/flash-rx.sh /dev/cu.usbserial-XXXX rx_1   # repeat for all nodes
```

---

## RX goes STALE (common)

**Symptom:** Dashboard shows `STALE 30s+` for one RX (often `rx_1`). Other nodes
fine. `curl …/debug/nodes` shows low `packets_total` that stopped increasing.
`ping <rx-ip>` may still work.

**Cause:** CSI callback used to `printf` every frame to USB serial **before**
UDP. With the board on a laptop USB port, the serial buffer backs up, the callback
blocks, and UDP stops — WiFi stays up.

**Fix (firmware, already in tree):**

- UDP sent before serial in `csi_component.h`
- `CONFIG_SEND_CSI_TO_SERIAL=n` in `sdkconfig.defaults`

**Recovery:**

1. Reflash the affected board: `./scripts/flash-rx.sh /dev/cu.usbserial-4 rx_1`
2. Prefer **wall USB power** for deployed nodes; laptop USB is OK for power only
   — do not run `idf.py monitor` during normal operation
3. Confirm packets climb: watch `packets_total` in `/debug/nodes` for 60 s

**rx_4 on `/dev/cu.usbserial-0001`:** some CH340 boards need manual **BOOT + EN**
during flash when CSI serial spam blocks auto-reset.

---

## Verify UDP without the backend

Stop uvicorn first (port 5566 is single-consumer):

```bash
./scripts/udp-listen.sh
# or Python recvfrom recipe in README.md
```

Do **not** use `nc -ul 5566` — macOS `nc` latches onto one sender and hides the
rest.

Expected ~15–25 packets/sec per active node over 20 s.

---

## Verify dashboard

1. Backend on host port 8000 (see above)
2. `docker compose up -d web api db redis` for UI at `:8080`
3. Open `/operations/space-reader` — **CONNECTED**, **4/4 Streaming RX**
4. Run **Calibration Wizard** (empty room 30 s) after geometry or environment changes

Tune presence: `PRESENCE_THRESHOLD` env (default `0.12` on adjusted scores).

---

## Quick knob reference

| Knob | Location |
|------|----------|
| Mac IP | `_components/sr_udp.h` → `SR_MAC_IP` (auto via flash script) |
| Node ID | flash script arg: `rx_1`…`rx_4`, `tx` |
| RX flood IPs | `_components/sockets_component.h` → `SR_RX_IPS[]` |
| WiFi | `active_sta/sdkconfig.defaults` |
| UDP port | `_components/sr_udp.h` → `SR_UDP_PORT` (5566) |
| Room geometry | dashboard wizard or `POST /calibrate/geometry` |
| Baseline | dashboard wizard or `POST /calibrate` |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `idf.py`: Cannot import `esp_idf_monitor` | `deactivate`; ensure flash script ran; use `get_idf` shell |
| `/dev/cu.usbserial-*` missing | Different USB port/cable; CH340 [macOS driver](http://www.wch-ic.com/downloads/CH341SER_MAC_ZIP.html) |
| Flash fails, no auto-reset | Hold BOOT, tap EN, release BOOT (rx_4 / `usbserial-0001`) |
| All nodes 0 in dashboard | Backend not on host, or Mac IP stale → reflash all |
| One node 0, others OK | Reflash that node; check `SR_RX_IPS` includes its IP (TX flood) |
| `Address already in use :5566` | Stop Docker `space-reader` or duplicate uvicorn |
| Motion always 0 | Re-run calibration wizard; check `baseline.json` and `/debug/nodes` scores |
