#!/usr/bin/env bash
# Flash the TX node (same active_sta firmware as RX, SR_NODE_ID=tx).
# Usage: ./scripts/flash-tx.sh [/dev/tty.usbserial-xxxx]
#
# TX also runs active_sta — it floods unicast packets round-robin to SR_RX_IPS[].
# Requires ESP-IDF (get_idf) and firmware/ESP32-CSI-Tool cloned.
set -euo pipefail

PORT="${1:-/dev/tty.usbserial-0001}"
SERVICE_DIR="$(cd "$(dirname "$0")/.." && pwd)"
exec "${SERVICE_DIR}/scripts/flash-rx.sh" "$PORT" tx
