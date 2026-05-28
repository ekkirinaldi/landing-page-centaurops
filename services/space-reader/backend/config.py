"""Static configuration for the space-reader backend.

Node positions are measured in meters from the room origin. Defaults assume
a 4 m x 4 m room with RX nodes at corners and TX in the centre. To override
without editing this file, drop a `nodes.json` next to it:

    {
      "tx":   [2.0, 2.0],
      "rx_1": [0.0, 0.0],
      "rx_2": [3.6, 0.0],
      "rx_3": [3.6, 4.2],
      "rx_4": [0.0, 4.2]
    }

Coordinates may be 2- or 3-tuples; the third axis is ignored by the 2D
localizer but kept here for future use.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Dict, Tuple

Position = Tuple[float, float, float]

NODES_PATH = Path(__file__).parent / "nodes.json"

DEFAULT_NODES: Dict[str, Position] = {
    "tx":   (2.0, 2.0, 1.5),
    "rx_1": (0.0, 0.0, 1.5),
    "rx_2": (4.0, 0.0, 1.5),
    "rx_3": (4.0, 4.0, 1.5),
    "rx_4": (0.0, 4.0, 1.5),
}


def _load_nodes() -> Dict[str, Position]:
    if not NODES_PATH.exists():
        return dict(DEFAULT_NODES)
    try:
        raw = json.loads(NODES_PATH.read_text())
        if "nodes" in raw:
            raw = raw["nodes"]
        nodes: Dict[str, Position] = {}
        for nid, coords in raw.items():
            if len(coords) == 2:
                x, y = coords
                nodes[nid] = (float(x), float(y), 1.5)
            elif len(coords) == 3:
                x, y, z = coords
                nodes[nid] = (float(x), float(y), float(z))
        return nodes or dict(DEFAULT_NODES)
    except (OSError, json.JSONDecodeError) as exc:
        print(f"[config] ignoring malformed nodes.json: {exc}")
        return dict(DEFAULT_NODES)


NODES: Dict[str, Position] = _load_nodes()

ROOM_GEOMETRY = None  # populated on startup via geometry.load_geometry()

WINDOW = 50
# Adjusted score (raw minus baseline headroom); tune per room via env.
PRESENCE_THRESHOLD = float(os.environ.get("PRESENCE_THRESHOLD", "0.12"))

UDP_PORT = int(os.environ.get("UDP_PORT", "5566"))
HTTP_PORT = int(os.environ.get("HTTP_PORT", "8000"))
WS_UPDATE_HZ = 5

BASELINE_PATH = Path(__file__).parent / "baseline.json"
BASELINE_DURATION_S = int(os.environ.get("BASELINE_DURATION_S", "30"))
BASELINE_HEADROOM = float(os.environ.get("BASELINE_HEADROOM", "1.05"))
