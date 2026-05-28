"""Parse a single CSI_DATA line from an RX ESP32 into a dict.

Wire format (per ESP32-CSI-Tool with our UDP forwarder patch):
    node_id=rx_1,CSI_DATA,STA,<mac>,<rssi>,<rate>,<sig_mode>,...,[i0 q0 i1 q1 ...]
"""

from __future__ import annotations

from typing import Optional, TypedDict

import numpy as np


class ParsedCSI(TypedDict):
    node: str
    rssi: int
    amps: np.ndarray


def parse_csi_line(line: str) -> Optional[ParsedCSI]:
    parts = line.split(",")
    if len(parts) < 5 or "CSI_DATA" not in line:
        return None

    node_id = parts[0].split("=", 1)[1] if parts[0].startswith("node_id=") else "unknown"

    try:
        rssi = int(parts[4])
    except (ValueError, IndexError):
        rssi = 0

    csi_raw = parts[-1].strip().strip("[]").split(" ")
    csi = np.array([int(x) for x in csi_raw if x.lstrip("-").isdigit()])
    if csi.size < 128:
        return None

    i = csi[::2].astype(float)
    q = csi[1::2].astype(float)
    amps = np.sqrt(i * i + q * q)[:64]
    return {"node": node_id, "rssi": rssi, "amps": amps}
