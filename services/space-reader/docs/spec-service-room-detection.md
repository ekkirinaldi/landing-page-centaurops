# ESP32 WiFi Sensing Project — Technical Spec

Let me put together a complete, actionable spec to get you from zero to working CSI pipeline on your Mac.

---

## 1. Project Overview

**Goal:** Build a 5-node WiFi CSI sensing mesh with real-time 3D visualization on Mac, capable of through-wall human presence/motion detection.

**Approach:** Phased — validate hardware first, scale to 5 nodes, then add visualization, then optimize for portability.

---

## 2. Hardware Inventory

### What You Have
- 5× ESP32-WROOM-32U DevKit V4 boards
- MacBook (development + visualization host)

### What You Need to Order (Total ~Rp 500K / ~$32)

| Item | Qty | Purpose |
|---|---|---|
| 2.4 GHz IPX/U.FL 3dBi antennas (Rp 10,250) | 5 | Connect to WROOM-32U |
| 18650 Shield V3 (Rp 36,494) | 5 | Battery power |
| Samsung INR18650-30Q or LG HG2 cells | 5 | Power source |
| Short USB-A → micro-USB cables (20cm) | 5 | Shield → ESP32 |
| Long micro-USB cable (1m) | 1 | Mac → ESP32 for flashing |
| Powered USB hub (4+ ports) | 1 | Flash multiple ESPs simultaneously |

---

## 3. Software Stack

### Mac Development Environment
- **macOS** — your existing setup
- **Homebrew** — package manager
- **Python 3.10+** — data processing & visualization
- **ESP-IDF v5.1** — Espressif's official SDK for CSI access
- **VS Code** — editor (optional but recommended)
- **CP210x or CH340 USB driver** — for ESP32 USB-serial bridge

### Firmware
- **ESP32-CSI-Tool** (Steven Hernandez) — primary CSI extraction
- **Custom UDP forwarder patch** — to stream CSI to Mac over WiFi

### Backend (Python on Mac)
- `FastAPI` — WebSocket server
- `numpy`, `scipy` — CSI signal processing
- `asyncio` — concurrent UDP listening
- `uvicorn` — ASGI server

### Visualization
- **Phase 1:** Matplotlib live plots (quick validation)
- **Phase 2:** React + Three.js dashboard (production)
- **Phase 3:** wifi-3d-fusion integration (advanced)

---

## 4. System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                       Physical Space                        │
│                                                             │
│   [N1: TX]    [N2: RX]    [N3: RX]    [N4: RX]   [N5: RX]   │
│      │           │           │           │           │      │
│      └───────────┴───────────┴───────────┴───────────┘      │
│                            │                                │
│              WiFi (Channel 6, dedicated SSID)               │
│                            │                                │
└────────────────────────────┼────────────────────────────────┘
                             │
                  UDP packets (CSI data)
                             │
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                          MacBook                            │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Python Backend (FastAPI on port 8000)               │   │
│  │  ├─ UDP listener (port 5566)                         │   │
│  │  ├─ Per-node ring buffers                            │   │
│  │  ├─ CSI parser & denoiser                            │   │
│  │  ├─ Motion score calculator                          │   │
│  │  ├─ Localization (weighted centroid)                 │   │
│  │  └─ WebSocket broadcaster                            │   │
│  └──────────────────────────────────────────────────────┘   │
│                            │                                │
│                            ▼                                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Browser Dashboard (localhost:8000)                  │   │
│  │  ├─ 3D room view (Three.js)                          │   │
│  │  ├─ Per-node motion bars                             │   │
│  │  ├─ Person position blob                             │   │
│  │  └─ CSV logger for training data                     │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. Network Configuration

| Parameter | Value | Reason |
|---|---|---|
| WiFi Channel | 6 (2437 MHz) | Avoid interference with home router |
| SSID (CSI mesh) | `csi_mesh` | Dedicated network |
| Password | `csi12345` | Simple, internal-only |
| TX node IP | `192.168.4.1` (AP mode) | ESP32 AP default |
| RX node IPs | `192.168.4.2–5` (DHCP) | Auto-assigned |
| Mac IP (for UDP) | Your Mac's LAN IP (e.g., `192.168.1.100`) | UDP destination |
| UDP port | `5566` | CSI data stream |
| HTTP/WS port | `8000` | Dashboard |

**Important:** The ESP32s will form their own WiFi network (TX as AP, RX as stations). The Mac needs to be on the **same network as your home router**, and the RX ESPs will need to also bridge to your home router to reach your Mac. Or alternatively, the Mac joins the ESP32's AP network.

**Simplest approach:** All 5 ESPs and your Mac join your **home WiFi router** as stations. TX sends CSI ping packets, RX receives them via the router. Mac receives UDP from RX nodes.

---

## 6. Per-Node Roles & Firmware Config

| Node | Role | Firmware | Project Name | Position |
|---|---|---|---|---|
| ESP32 #1 | TX (CSI source) | `active_sta` | `node_tx` | Center of area |
| ESP32 #2 | RX | `active_sta` (with CSI callback) | `node_rx_1` | Corner 1 |
| ESP32 #3 | RX | `active_sta` (with CSI callback) | `node_rx_2` | Corner 2 |
| ESP32 #4 | RX | `active_sta` (with CSI callback) | `node_rx_3` | Corner 3 |
| ESP32 #5 | RX | `active_sta` (with CSI callback) | `node_rx_4` | Corner 4 / through wall |

**TX node** sends ping packets every 50ms (20 Hz) to a known target IP.
**RX nodes** sniff WiFi frames in monitor mode, extract CSI when packets from TX arrive, forward to Mac via UDP.

---

## 7. Implementation Phases

### Phase 1: Mac Environment Setup (Day 1, ~2 hours)
**Goal:** ESP-IDF working, can flash blink example to 1 ESP32.

```bash
# Install Homebrew if not already
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install dependencies
brew install cmake ninja dfu-util python3

# Clone ESP-IDF
mkdir -p ~/esp && cd ~/esp
git clone -b v5.1.2 --recursive https://github.com/espressif/esp-idf.git
cd esp-idf
./install.sh esp32

# Add to ~/.zshrc for permanent setup
echo 'alias get_idf=". $HOME/esp/esp-idf/export.sh"' >> ~/.zshrc
source ~/.zshrc
get_idf  # activates ESP-IDF environment
```

**Install USB-Serial driver:**
- For CP210x chips: download from Silicon Labs
- For CH340 chips: download from WCH (most Indonesian-market boards use CH340)

**Test:**
```bash
# Plug ESP32 in via USB
ls /dev/tty.* | grep -i usb
# Should see something like /dev/tty.usbserial-0001 or /dev/tty.wchusbserial...

# Flash blink example
cd ~/esp/esp-idf/examples/get-started/blink
idf.py set-target esp32
idf.py -p /dev/tty.usbserial-0001 flash monitor
# Exit with Ctrl+]
```

**Success criterion:** Onboard LED blinks.

---

### Phase 2: Single-Pair CSI Capture (Day 2, ~3 hours)
**Goal:** 2 ESP32s exchanging CSI, data visible on Mac serial monitor.

```bash
cd ~
git clone https://github.com/StevenMHernandez/ESP32-CSI-Tool.git
cd ESP32-CSI-Tool

# Flash ESP32 #1 as Access Point
cd active_ap
idf.py set-target esp32
idf.py menuconfig
# Navigate to: ESP32 CSI Tool Config
#   → Set Project Name = "node_tx"
#   → Save and exit
idf.py -p /dev/tty.usbserial-0001 flash monitor
# Note the AP SSID it creates (default: "csi_tx_ap")
# Ctrl+] to exit

# Flash ESP32 #2 as Station (RX)
cd ../active_sta
idf.py menuconfig
# Set: WiFi SSID = the AP name from above
# Set: Project Name = "node_rx_1"
idf.py -p /dev/tty.usbserial-0002 flash monitor
```

You should see lines like:
```
CSI_DATA,STA,8c:aa:b5:..,-42,11,1,...,[64 amplitude/phase values]
```

**Success criterion:** Continuous `CSI_DATA` lines streaming. Wave hand between nodes → amplitude values change.

**Quick visualization:**
```bash
# In a new terminal
pip3 install numpy matplotlib pyserial
idf.py -p /dev/tty.usbserial-0002 monitor | tee csi_capture.csv
# Run for 30 seconds, walk in front of nodes, Ctrl+]
```

Plot the capture:
```python
# plot_csi.py
import numpy as np
import matplotlib.pyplot as plt

data = []
with open('csi_capture.csv') as f:
    for line in f:
        if 'CSI_DATA' in line:
            try:
                parts = line.strip().split(',')
                csi_raw = parts[-1].strip().strip('"[]').split(' ')
                csi = np.array([int(x) for x in csi_raw if x.lstrip('-').isdigit()])
                if len(csi) >= 128:  # 64 subcarriers × 2 (I/Q)
                    amps = np.sqrt(csi[::2]**2 + csi[1::2]**2)
                    data.append(amps[:64])
            except Exception:
                continue

amps = np.array(data)
print(f"Captured {len(amps)} samples")
plt.figure(figsize=(12, 6))
plt.imshow(amps.T, aspect='auto', cmap='viridis')
plt.colorbar(label='Amplitude')
plt.xlabel('Time (samples)')
plt.ylabel('Subcarrier index')
plt.title('CSI Amplitude — vertical bands = motion events')
plt.savefig('csi_heatmap.png')
plt.show()
```

---

### Phase 3: UDP Forwarding from RX Nodes (Day 3, ~2 hours)
**Goal:** RX nodes send CSI to Mac via UDP instead of serial.

Patch `active_sta/main/main.c` to add UDP socket. Add after WiFi connects:

```c
#include "lwip/sockets.h"
#include "lwip/netdb.h"

static int udp_sock = -1;
static struct sockaddr_in dest_addr;

void init_udp_sender() {
    udp_sock = socket(AF_INET, SOCK_DGRAM, IPPROTO_IP);
    dest_addr.sin_family = AF_INET;
    dest_addr.sin_port = htons(5566);
    dest_addr.sin_addr.s_addr = inet_addr("192.168.1.100"); // YOUR MAC IP
}

// Inside the CSI callback function, after printf(...) of CSI_DATA line:
if (udp_sock >= 0) {
    // Reuse the same formatted string sent to serial
    sendto(udp_sock, csi_line_buffer, strlen(csi_line_buffer), 0,
           (struct sockaddr*)&dest_addr, sizeof(dest_addr));
}
```

Find your Mac's LAN IP:
```bash
ipconfig getifaddr en0   # for WiFi
# e.g., 192.168.1.100
```

On Mac, test UDP receive:
```bash
# Quick test
nc -ul 5566
# Should see CSI_DATA lines flowing in
```

**Success criterion:** Mac receives CSI over UDP, no USB cable needed for RX.

---

### Phase 4: Scale to 5 Nodes (Day 4, ~2 hours)
**Goal:** All 5 ESPs running, 4 RX streaming to Mac.

Flash all 5 boards with appropriate firmware (1 AP + 4 STA). Each STA's `Project Name` should differ so you can identify which node sent which CSI.

**Hardcode node ID** in firmware:
```c
#define NODE_ID "rx_1"  // change per board: rx_1, rx_2, rx_3, rx_4
// Prepend to UDP packet: "node_id=rx_2,CSI_DATA,..."
```

**Multi-board flashing tip:** Use a powered USB hub. Flash sequentially:
```bash
# Identify which port is which
ls /dev/tty.usb*
# Plug one in at a time, note the device name, label physically

# Flash board 1
idf.py -p /dev/tty.usbserial-0001 flash
# Flash board 2
idf.py -p /dev/tty.usbserial-0002 flash
# ... etc
```

---

### Phase 5: Python Backend (Day 5, ~3 hours)
**Goal:** FastAPI server aggregates CSI from all 5 nodes, computes motion scores, streams to browser via WebSocket.

Project structure:
```
~/wifi-sensing/
├── backend/
│   ├── server.py          # FastAPI + UDP listener
│   ├── csi_parser.py      # Parse CSI_DATA lines
│   ├── processor.py       # Denoising, motion score
│   └── localizer.py       # Weighted centroid
├── frontend/
│   └── index.html         # Three.js dashboard
├── data/
│   └── captures/          # Logged training data
└── requirements.txt
```

Install:
```bash
mkdir -p ~/wifi-sensing && cd ~/wifi-sensing
python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn websockets numpy scipy
```

Backend skeleton (`server.py`):
```python
import asyncio
import socket
import numpy as np
from collections import deque, defaultdict
from fastapi import FastAPI, WebSocket
from contextlib import asynccontextmanager

# Configurable node positions (meters) — measure your room
NODES = {
    "tx":   (2.5, 2.5, 1.5),
    "rx_1": (0.0, 0.0, 1.5),
    "rx_2": (5.0, 0.0, 1.5),
    "rx_3": (5.0, 5.0, 1.5),
    "rx_4": (0.0, 5.0, 1.5),
}

WINDOW = 50  # samples
buffers = defaultdict(lambda: deque(maxlen=WINDOW))
clients = set()

def parse_csi_line(line: str):
    """Parse 'node_id=rx_2,CSI_DATA,...,[amp/phase values]'"""
    parts = line.split(',')
    node_id = parts[0].split('=')[1] if 'node_id=' in parts[0] else 'unknown'
    rssi = int(parts[4]) if len(parts) > 4 else 0
    csi_raw = parts[-1].strip().strip('[]').split(' ')
    csi = np.array([int(x) for x in csi_raw if x.lstrip('-').isdigit()])
    if len(csi) < 128:
        return None
    amps = np.sqrt(csi[::2].astype(float)**2 + csi[1::2].astype(float)**2)
    return {"node": node_id, "rssi": rssi, "amps": amps[:64]}

async def udp_listener():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.bind(("0.0.0.0", 5566))
    sock.setblocking(False)
    loop = asyncio.get_event_loop()
    while True:
        try:
            data, _ = await loop.sock_recvfrom(sock, 4096)
            line = data.decode(errors='ignore').strip()
            parsed = parse_csi_line(line)
            if parsed:
                buffers[parsed["node"]].append(parsed)
        except Exception as e:
            print(f"UDP error: {e}")
            await asyncio.sleep(0.01)

def motion_score(node_id):
    buf = list(buffers[node_id])
    if len(buf) < 20:
        return 0.0
    amps_matrix = np.array([s["amps"] for s in buf[-20:]])
    return float(np.mean(np.std(amps_matrix, axis=0)))

def estimate_position(scores):
    """Weighted centroid of RX nodes by motion score."""
    total = sum(scores.values())
    if total < 0.1:
        return None
    x = sum(scores[n] * NODES[n][0] for n in scores if n in NODES) / total
    y = sum(scores[n] * NODES[n][1] for n in scores if n in NODES) / total
    z = sum(scores[n] * NODES[n][2] for n in scores if n in NODES) / total
    return (x, y, z)

@asynccontextmanager
async def lifespan(app):
    task = asyncio.create_task(udp_listener())
    yield
    task.cancel()

app = FastAPI(lifespan=lifespan)

@app.websocket("/ws")
async def ws_endpoint(ws: WebSocket):
    await ws.accept()
    clients.add(ws)
    try:
        while True:
            await asyncio.sleep(0.2)  # 5 Hz updates
            scores = {n: motion_score(n) for n in buffers if n != "tx"}
            position = estimate_position(scores)
            await ws.send_json({
                "scores": scores,
                "position": position,
                "presence": any(s > 2.0 for s in scores.values()),
            })
    except Exception:
        clients.discard(ws)

@app.get("/")
async def root():
    return {"status": "running", "active_nodes": list(buffers.keys())}
```

Run:
```bash
uvicorn server:app --host 0.0.0.0 --port 8000 --reload
```

**Success criterion:** `curl http://localhost:8000` returns active nodes. Connecting to `ws://localhost:8000/ws` streams JSON.

---

### Phase 6: 3D Visualization (Day 6, ~3 hours)
**Goal:** Browser shows 3D room with live person position.

Create `frontend/index.html` — single-file Three.js app (use the React Three Fiber code I provided earlier, or vanilla Three.js for simplicity). FastAPI serves it as static files.

---

### Phase 7: Portability & Polish (Day 7+)
- Wire ESP32s to 18650 shields
- 3D-print or buy cases
- Calibrate node positions in `NODES` dict
- Tune motion threshold per environment
- Log labeled data for ML training (optional next step)

---

## 8. Acceptance Criteria

| Milestone | How to Verify |
|---|---|
| ESP-IDF installed | `idf.py --version` works on Mac |
| 1 ESP32 flashed | LED blinks |
| 2-node CSI capture | `CSI_DATA` lines flow on serial |
| Motion visible in data | Heatmap shows bands when walking |
| 5-node UDP mesh | `netstat` shows packets from 4 RX IPs |
| Backend running | `localhost:8000` returns JSON |
| Dashboard live | Browser shows 3D room, blob moves when you walk |
| Through-wall test | Motion detected in adjacent room |
| Battery operation | 1 node runs 8+ hours unplugged |

---

## 9. Risks & Mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| CH340 driver issues on Mac | High | Install WCH driver before plugging in |
| WROOM-32U needs antenna | Certain | Antennas already ordered |
| ESP32 unreliable CSI on noisy WiFi | Medium | Use dedicated channel 6 or 11 |
| UDP packet loss | Low | Buffer in firmware, sequence numbers |
| Mac IP changes (DHCP) | Medium | Set static DHCP lease in router |
| ESP-IDF version incompatibility | Medium | Pin v5.1.2 specifically |
| Battery shield cuts power on low-current draw | Low | Verify with 5-min idle test before deploying |

---

## 10. What I Need From You to Proceed

Quick check before we dive in:

1. **Your macOS version** — `sw_vers` (different versions have different driver quirks)
2. **Mac architecture** — Intel or Apple Silicon (M1/M2/M3)? (`uname -m`)
3. **Do you have Homebrew already?** — `which brew`
4. **Approximate room dimensions** — where you'll deploy (e.g., 5m × 4m apartment)
5. **Through-wall priority?** — Do you want to detect across one wall or just same-room?

Once you answer these, we can start **Phase 1 right now** — get your Mac ready, install ESP-IDF, and flash your first ESP32 today. Want to go?