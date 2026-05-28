#!/usr/bin/env bash
# Prints the Mac's LAN IPv4 address. Tries WiFi (en0) first, then en1.
# Exits non-zero with a friendly message if no IP is found.
set -euo pipefail

for iface in en0 en1; do
  ip="$(ipconfig getifaddr "$iface" 2>/dev/null || true)"
  if [[ -n "${ip:-}" ]]; then
    echo "$ip"
    exit 0
  fi
done

echo "error: no IPv4 address found on en0 or en1 — connect to WiFi/Ethernet first" >&2
exit 1
