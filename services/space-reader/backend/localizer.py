"""Weighted-centroid position estimate from per-node motion scores.

Weights use ``score**WEIGHT_POWER`` so the most-disturbed node dominates
the estimate instead of being averaged-out by quieter neighbours.
"""

from __future__ import annotations

from typing import Mapping, Optional, Tuple

from config import NODES

Position = Tuple[float, float, float]

WEIGHT_POWER = 2.0
MIN_TOTAL_WEIGHT = 1e-3


def estimate_position(scores: Mapping[str, float]) -> Optional[Position]:
    weighted = {
        n: s ** WEIGHT_POWER
        for n, s in scores.items()
        if n in NODES and s > 0
    }
    total = sum(weighted.values())
    if total < MIN_TOTAL_WEIGHT:
        return None
    x = sum(w * NODES[n][0] for n, w in weighted.items()) / total
    y = sum(w * NODES[n][1] for n, w in weighted.items()) / total
    z = sum(w * NODES[n][2] for n, w in weighted.items()) / total
    return (x, y, z)
