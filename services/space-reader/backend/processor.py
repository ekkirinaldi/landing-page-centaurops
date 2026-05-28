"""Motion score: variance across recent CSI amplitude samples."""

from __future__ import annotations

from collections import deque
from typing import Deque, Mapping

import numpy as np

from csi_parser import ParsedCSI


def motion_score(buf: Deque[ParsedCSI], window: int = 20) -> float:
    """Raw amplitude variance over the most recent `window` samples."""
    if len(buf) < window:
        return 0.0
    recent = list(buf)[-window:]
    matrix = np.array([s["amps"] for s in recent])
    return float(np.mean(np.std(matrix, axis=0)))


def all_raw_motion_scores(
    buffers: Mapping[str, Deque[ParsedCSI]],
    window: int = 20,
) -> dict[str, float]:
    """Per-node raw variance before baseline subtraction."""
    out: dict[str, float] = {}
    for node, buf in buffers.items():
        if node == "tx":
            continue
        out[node] = motion_score(buf, window)
    return out


def all_motion_scores(
    buffers: Mapping[str, Deque[ParsedCSI]],
    window: int = 20,
) -> dict[str, float]:
    """Per-node motion scores with the per-node baseline subtracted.

    `tx` is excluded — it isn't a sensing receiver.
    """
    from calibration import apply_baseline

    out: dict[str, float] = {}
    for node, buf in buffers.items():
        if node == "tx":
            continue
        raw = motion_score(buf, window)
        out[node] = apply_baseline(node, raw)
    return out
