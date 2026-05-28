# Replicating nodes and changing networks

This is the operational guide for everything that happens **after** the
initial bring-up: adding more RX nodes, swapping WiFi networks, dealing
with IP changes, and reasoning about the dedicated-AP topology when we
eventually move to one. Start with [`reflash-and-operations.md`](reflash-and-operations.md)
for the full reflash checklist; use [`flashing-runbook.md`](flashing-runbook.md)
for first-time step-by-step commands.

## What's actually flashed today

The "TX as SoftAP" idea from the spec is **not** what's running. Current setup:

- **TX and all RXs run `active_sta`** — TX is an RX with `SR_NODE_ID="tx"`.
- **All join home WiFi** (`Tman Kemuning_EXT`, `192.168.0.0/24`).
- **TX round-robins unicast flood** to every IP in `SR_RX_IPS[]` in
  `sockets_component.h` (~100 Hz total, shared across 4 RXs).
- **Each board forwards CSI** to the Mac at `SR_MAC_IP:5566` with
  `node_id=<id>,` prefix. UDP is sent **before** optional serial logging.

Operational guide: [`reflash-and-operations.md`](reflash-and-operations.md).

### sdkconfig.defaults that matter

`firmware/ESP32-CSI-Tool/active_sta/sdkconfig.defaults`:

```
CONFIG_SHOULD_COLLECT_CSI=y
CONFIG_SHOULD_COLLECT_ONLY_LLTF=y
CONFIG_SEND_CSI_TO_SERIAL=n
CONFIG_SEND_CSI_TO_SD=n
CONFIG_ESP_WIFI_SSID="Tman Kemuning_EXT"
CONFIG_ESP_WIFI_PASSWORD="…"
CONFIG_WIFI_CHANNEL=0
CONFIG_PACKET_RATE=100
CONFIG_ESP_WIFI_CSI_ENABLED=y
```

`CONFIG_SEND_CSI_TO_SERIAL=n` keeps USB-powered nodes from stalling when a
laptop is attached. Use `FLASH_MONITOR=1 ./scripts/flash-rx.sh …` only when
debugging.

`CONFIG_ESP_WIFI_CSI_ENABLED=y` is required — without it the board reboot-loops
on `esp_wifi_set_csi(true)`.

---

## Adding a new RX (rx_2, rx_3, rx_4, …)

The full loop is ~3 minutes per board once ESP-IDF is active.

### 1. Plug the board in and find its port

```bash
ls /dev/tty.usbserial-* /dev/tty.usbmodem-* 2>/dev/null
```

Note the new device path (e.g. `/dev/tty.usbserial-5`). USB-serial chips
on the WROOM-32U devboards are either CH340 (most common) or CP210x;
both enumerate as `tty.usbserial-XXXX` on macOS once the driver is
loaded. If nothing appears, see Troubleshooting at the bottom.

### 2. Set the node ID for this board

Edit one line in `firmware/ESP32-CSI-Tool/_components/sr_udp.h`:

```c
#ifndef SR_NODE_ID
#define SR_NODE_ID "rx_2"   // ← change to rx_2 / rx_3 / rx_4 for each board
#endif
```

`SR_MAC_IP` should already be correct from the last bring-up. If your
Mac's IP changed, see "Mac IP changed" below.

### 3. Build and flash

```bash
deactivate 2>/dev/null || true
source ~/.zshrc && get_idf
cd services/space-reader
./scripts/flash-rx.sh /dev/tty.usbserial-5 rx_2
```

`flash-rx.sh` sets Mac IP + node ID, builds `active_sta`, and flashes.

### 4. Verify on the Mac

```bash
python3 -c "
import socket, time
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.bind(('0.0.0.0', 5566)); s.settimeout(1.0)
end = time.time() + 20
counts = {}
while time.time() < end:
    try: data, addr = s.recvfrom(4096)
    except socket.timeout: continue
    nid = data.split(b',', 1)[0].decode(errors='replace')
    counts[nid] = counts.get(nid, 0) + 1
print(counts)
"
```

You should see the new `node_id=rx_2` entry alongside the existing
`tx` and `rx_1`. If `rx_2` is **0** or very low while the others are
fine, the board can hear the AP but isn't receiving the inter-STA
unicast flood — see "Why a new RX may see low rate" below.

### 5. Don't use `nc -ul 5566` to verify

`nc -ul` on macOS locks onto the first sender it sees and silently
drops packets from every other source. It will look like only one
node is transmitting. Use the Python recipe above (or `socat`) —
`recvfrom` returns the source address for every packet.

### Why a new RX may see low rate

TX round-robins through `SR_RX_IPS[]` in `sockets_component.h`. If a new RX's
IP is **missing** from that array, it only sees incidental WiFi traffic — low
CSI rate. Add its DHCP IP and reflash **TX**.

After any RX IP change, see [`reflash-and-operations.md`](reflash-and-operations.md).

---

## Changing the WiFi network

The credentials live in two places:

1. **`active_sta/sdkconfig.defaults`** — the source of truth, gets
   committed to git.
2. **`active_sta/sdkconfig`** — generated, gets overwritten by
   `idf.py reconfigure`.

To switch to a different network (e.g. when moving the rig to a new
site), edit `sdkconfig.defaults`:

```
CONFIG_ESP_WIFI_SSID="NewSSID"
CONFIG_ESP_WIFI_PASSWORD="newpassword"
```

Then for **every board** (tx, rx_1, rx_2, …):

```bash
cd services/space-reader/firmware/ESP32-CSI-Tool/active_sta
idf.py reconfigure          # regenerate sdkconfig from defaults
idf.py build
idf.py -p /dev/tty.usbserial-XXXX flash
```

`reconfigure` matters because `sdkconfig` is sticky — without it, the
build keeps using the old SSID even though `sdkconfig.defaults`
changed. If you ever see "I changed the password but it still tries
the old one", this is why.

### Mac IP changed (DHCP lease rolled over)

Reflash **every** board — `flash-rx.sh` picks up the current Mac IP automatically:

```bash
./scripts/find-mac-ip.sh
./scripts/flash-rx.sh /dev/cu.usbserial-XXXX rx_1   # repeat tx + all rx
```

Or pin DHCP reservations in the router so reflashes are rare.

### New subnet (e.g. `10.0.0.x` router)

Update `SR_MAC_IP` (via reflash) and `SR_RX_IPS[]` in
`sockets_component.h`, then reflash TX and all RXs. Full checklist:
[`reflash-and-operations.md`](reflash-and-operations.md).

---

## Adding a dedicated CSI network later

If home-WiFi interference becomes a problem (motion floor too high,
CSI quality bad), the next step is a dedicated 2.4 GHz AP for the
mesh. Two viable shapes:

### Shape A — Separate AP, Mac stays on home WiFi

You add a cheap travel router (GL.iNet, etc.) bridged into your home
LAN. Both networks share the same IP range so the ESPs can still reach
the Mac at its home-WiFi IP.

```
    home AP                     csi_mesh AP (bridged)
       │                                │
       ├─ Mac (192.168.0.5)             │
       │                                ├─ tx   (192.168.0.21)
       │                                ├─ rx_1 (192.168.0.22)
       │                                ├─ rx_2 (192.168.0.23)
       │                                ├─ rx_3 (192.168.0.24)
       │                                └─ rx_4 (192.168.0.25)
       │                                │
       └────── same LAN, bridged ───────┘
```

Update `sdkconfig.defaults` SSID/password to `csi_mesh`/`csi12345` (or
whatever you set on the travel router) and reflash all boards. The
Mac doesn't move. Channel: set the travel router to channel 6 (or
whatever your home AP is **not** on) and leave
`CONFIG_WIFI_CHANNEL=0` on the ESP side.

### Shape B — Mac also moves to csi_mesh (no bridge)

If the travel router can't be bridged, the Mac joins `csi_mesh`
directly. The Mac then has no internet unless you keep Ethernet
plugged in for that. The ESPs pick up the Mac's new IP on the
`csi_mesh` subnet (e.g. `192.168.8.5`); update `SR_MAC_IP` accordingly.

This is simpler to set up but more annoying to operate, so prefer
Shape A when you can.

### What does *not* work

Trying to have the ESPs straddle two networks — joining `csi_mesh`
for CSI capture but routing UDP via home WiFi — is **not supported**
by ESP32-CSI-Tool out of the box. ESP32 STA can only associate with
one AP at a time. You'd need either a custom dual-iface build or the
bridged-AP shape above.

---

## Quick reference: knobs and where they live

| Knob              | File                                                                       | Per-board? |
|-------------------|----------------------------------------------------------------------------|------------|
| WiFi SSID/pass    | `active_sta/sdkconfig.defaults`                                            | No (same)  |
| Mac IP | `_components/sr_udp.h` → `SR_MAC_IP` (set by flash script) | No (same) |
| RX flood IPs | `_components/sockets_component.h` → `SR_RX_IPS[]` | No (same) |
| Node ID | flash script / `sr_udp.h` → `SR_NODE_ID` | **Yes** |
| UDP port          | `_components/sr_udp.h` → `SR_UDP_PORT`                                     | No (same)  |
| Packet rate (Hz)  | `active_sta/sdkconfig.defaults` → `CONFIG_PACKET_RATE`                     | No (same)  |
| CSI feature flag  | `active_sta/sdkconfig.defaults` → `CONFIG_ESP_WIFI_CSI_ENABLED=y`          | No (same)  |

The only thing you change between boards is `SR_NODE_ID`. Everything
else is global.

---

## Troubleshooting

**Board boots into a reboot loop on `esp_wifi_set_csi(true)`** — the
IDF-level CSI feature is disabled. Check
`active_sta/sdkconfig.defaults` for `CONFIG_ESP_WIFI_CSI_ENABLED=y`
and run `idf.py reconfigure && idf.py build` before flashing.

**Build keeps using old WiFi credentials after editing
`sdkconfig.defaults`** — `idf.py` won't pick up changes to defaults
when `sdkconfig` already exists. Run `idf.py reconfigure` (or delete
`sdkconfig` and re-run `idf.py build`).

**`/dev/tty.usbserial-X` doesn't appear** — plug into a different USB
port (some hubs eat the CH340 enumeration). For CH340 boards on
Apple Silicon you may need the
[WCH macOS driver](http://www.wch-ic.com/downloads/CH341SER_MAC_ZIP.html);
CP210x usually works out of the box.

**UDP listener sees one node only** — you're using `nc -ul`. Switch
to the Python `recvfrom` recipe above. `socat - UDP-RECV:5566`
also works.

**RX serial shows CSI but Mac sees no UDP** — wrong subnet. Either
the ESP didn't get an IP on the same subnet as the Mac (different
DHCP zone, captive portal, or guest network), or `SR_MAC_IP` is
stale. Run `ipconfig getifaddr en0` on the Mac and check the ESP's
boot log for `sta ip:`.

**CSI rate is much lower than `CONFIG_PACKET_RATE`** — check the RX IP is listed
in `SR_RX_IPS[]` and TX was reflashed. Also expected on weak signal (RSSI < -85).

**One RX goes STALE while ping works** — reflash that board (USB serial
backpressure on old firmware). See
[`reflash-and-operations.md`](reflash-and-operations.md#rx-goes-stale-common).
