# Firmware

Third-party ESP32 firmware lives in `ESP32-CSI-Tool/` (gitignored — clone it).
We add only:
- `patches/01-udp-forwarder.patch` — sends each CSI line to the Mac via UDP
- `patches/main_c_snippet.c` — same change, ready to paste manually if the patch fails

## One-time setup

```bash
cd services/space-reader/firmware
git clone https://github.com/StevenMHernandez/ESP32-CSI-Tool.git
```

## Flashing

After `get_idf` is active in your shell:

```bash
# TX board — sends CSI ping packets (one-time menuconfig required, see docs/flashing-runbook.md)
./scripts/flash-tx.sh /dev/tty.usbserial-0001

# RX board — applies the UDP patch and substitutes your Mac IP + node ID
./scripts/flash-rx.sh /dev/tty.usbserial-4 rx_1
```

`flash-rx.sh` is idempotent — re-running re-applies the patch only if
needed, then re-injects the current Mac IP.

## If the patch fails to apply

ESP32-CSI-Tool upstream may have rearranged `active_sta/main/main.c`.
Open `patches/main_c_snippet.c` — it contains the 4 blocks to paste manually,
with comments showing where each goes. After pasting, re-run `flash-rx.sh`
(the script's sed step will substitute the `__SPACE_READER_*__` tokens).

## menuconfig settings

When `idf.py menuconfig` opens, set (under "ESP32 CSI Tool Config" or similar):

| Field           | TX (`active_ap`) | RX (`active_sta`) |
|-----------------|-------------------|-------------------|
| Project Name    | `node_tx`         | `node_rx_1` (etc) |
| WiFi SSID       | `csi_mesh`        | `csi_mesh`        |
| WiFi password   | `csi12345`        | `csi12345`        |
| WiFi channel    | `6`               | `6`               |
