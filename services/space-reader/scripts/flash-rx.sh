#!/usr/bin/env bash
# Flash an RX (active_sta + UDP forwarder) firmware onto an ESP32.
# Usage: ./scripts/flash-rx.sh [/dev/tty.usbserial-xxxx] [node_id]
# Default port:    /dev/tty.usbserial-4
# Default node_id: rx_1
#
# Requires: ESP-IDF activated (run `get_idf` first).
#           firmware/ESP32-CSI-Tool/ cloned.
#
# The UDP forwarder lives in _components/sr_udp.h and is hooked into
# csi_component.h's _wifi_csi_cb. This script substitutes the Mac IP
# and node_id markers in sr_udp.h before building.
set -euo pipefail

# Backend .venv on PATH breaks idf.py (wrong Python, missing esp_idf_monitor).
unset VIRTUAL_ENV
export PATH="$(echo "$PATH" | tr ':' '\n' | grep -v '/\.venv/bin' | paste -sd: -)"

PORT="${1:-/dev/tty.usbserial-4}"
NODE_ID="${2:-rx_1}"
SERVICE_DIR="$(cd "$(dirname "$0")/.." && pwd)"
TOOL_DIR="${SERVICE_DIR}/firmware/ESP32-CSI-Tool"
STA_DIR="${TOOL_DIR}/active_sta"
SR_UDP_HEADER="${TOOL_DIR}/_components/sr_udp.h"

if ! command -v idf.py >/dev/null 2>&1; then
  echo "error: idf.py not on PATH. Activate ESP-IDF first: run 'get_idf'" >&2
  exit 1
fi

if [[ ! -d "$STA_DIR" ]]; then
  echo "error: $STA_DIR not found. Clone ESP32-CSI-Tool first (see firmware/README.md)." >&2
  exit 1
fi

if [[ ! -f "$SR_UDP_HEADER" ]]; then
  echo "error: $SR_UDP_HEADER not found." >&2
  exit 1
fi

if [[ ! -e "$PORT" ]]; then
  echo "error: $PORT does not exist." >&2
  ls /dev/tty.usb* 2>/dev/null || true
  exit 1
fi

MAC_IP="$("${SERVICE_DIR}/scripts/find-mac-ip.sh")"
echo "==> Using Mac IP: $MAC_IP"
echo "==> Node ID: $NODE_ID"

# Substitute the markers in sr_udp.h. Re-runnable: matches both the
# original marker tokens and any previously-substituted values.
python3 - "$SR_UDP_HEADER" "$MAC_IP" "$NODE_ID" <<'PY'
import re, sys, pathlib
path = pathlib.Path(sys.argv[1])
mac_ip, node_id = sys.argv[2], sys.argv[3]
text = path.read_text()
text = re.sub(r'#define SR_NODE_ID "[^"]*"', f'#define SR_NODE_ID "{node_id}"', text)
text = re.sub(r'#define SR_MAC_IP "[^"]*"', f'#define SR_MAC_IP "{mac_ip}"', text)
path.write_text(text)
PY

echo "==> Flashing RX firmware ($NODE_ID -> $MAC_IP:5566) to $PORT"
cd "$STA_DIR"
idf.py set-target esp32
idf.py -p "$PORT" flash
if [[ "${FLASH_MONITOR:-0}" == "1" ]]; then
  idf.py -p "$PORT" monitor
fi
