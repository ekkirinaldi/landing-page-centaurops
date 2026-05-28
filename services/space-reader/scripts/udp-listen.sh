#!/usr/bin/env bash
# Smoke test: listen for UDP packets from RX nodes on port 5566.
# Prints incoming lines to stdout. Ctrl-C to stop.
set -euo pipefail

PORT="${1:-5566}"
echo "==> Listening for UDP on 0.0.0.0:${PORT} (Ctrl-C to stop)"
exec nc -ul "$PORT"
