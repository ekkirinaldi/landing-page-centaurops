"""Per-node baseline calibration.

Records the raw motion-score noise floor of each node while the room is
empty, persists it to ``baseline.json``, and exposes it to the processor
so live scores can be reported as ``raw - baseline * headroom``.

State machine
-------------

``idle`` → ``starting`` → ``warming`` → ``running`` → ``ready``
                                                  ↘ ``error``

* ``starting`` is set synchronously by ``start_calibration`` so the very
  next WebSocket frame reflects the new session.
* ``warming`` waits up to ``WARMUP_TIMEOUT_S`` for any non-tx node to
  reach ``WINDOW`` samples. Avoids the 30 s silent failure when buffers
  are cold or UDP is stalled.
* ``running`` samples motion scores every ``SAMPLE_INTERVAL_S``.
* ``ready`` and ``error`` are terminal until the next session.
"""

from __future__ import annotations

import asyncio
import json
import time
import uuid
from collections import defaultdict
from dataclasses import dataclass, field
from typing import Deque, Dict, Mapping

from config import BASELINE_HEADROOM, BASELINE_PATH, WINDOW
from csi_parser import ParsedCSI
from processor import motion_score

WARMUP_TIMEOUT_S = 5.0
WARMUP_POLL_S = 0.2
SAMPLE_INTERVAL_S = 0.5


@dataclass
class CalibrationStatus:
    state: str = "idle"
    session_id: str = ""
    started_at: float = 0.0
    duration_s: int = 0
    samples: Dict[str, int] = field(default_factory=dict)
    baseline: Dict[str, float] = field(default_factory=dict)
    error: str | None = None

    @property
    def elapsed_s(self) -> float:
        if not self.started_at:
            return 0.0
        return min(self.duration_s, time.monotonic() - self.started_at)

    @property
    def progress(self) -> float:
        if not self.duration_s:
            return 0.0
        return min(1.0, self.elapsed_s / self.duration_s)

    def to_dict(self) -> dict:
        return {
            "state": self.state,
            "session_id": self.session_id,
            "duration_s": self.duration_s,
            "elapsed_s": round(self.elapsed_s, 2),
            "progress": round(self.progress, 3),
            "samples": dict(self.samples),
            "baseline": {k: round(v, 4) for k, v in self.baseline.items()},
            "error": self.error,
        }


_status = CalibrationStatus()
_lock = asyncio.Lock()
_baseline: Dict[str, float] = {}


def load_baseline() -> Dict[str, float]:
    global _baseline, _status
    if not BASELINE_PATH.exists():
        _baseline = {}
        return _baseline
    try:
        data = json.loads(BASELINE_PATH.read_text())
        _baseline = {k: float(v) for k, v in data.get("baseline", {}).items()}
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"[calibration] ignoring malformed baseline.json: {exc}")
        _baseline = {}
        return _baseline

    if _baseline and _status.state == "idle":
        _status.baseline = dict(_baseline)
        _status.state = "ready"
    return _baseline


def get_baseline() -> Mapping[str, float]:
    return _baseline


def apply_baseline(node: str, raw: float) -> float:
    floor = _baseline.get(node, 0.0) * BASELINE_HEADROOM
    return max(0.0, raw - floor)


def status_dict() -> dict:
    return _status.to_dict()


def is_running() -> bool:
    return _status.state in ("starting", "warming", "running")


def start_calibration(
    buffers: Mapping[str, Deque[ParsedCSI]],
    duration_s: int,
) -> dict | None:
    """Synchronously stamp ``starting`` state and schedule the async run.

    Returns the status dict on success, or ``None`` if a run is already
    in flight (caller should surface ``accepted: False``).
    """
    global _status
    if _lock.locked() or is_running():
        return None

    _status = CalibrationStatus(
        state="starting",
        session_id=uuid.uuid4().hex,
        started_at=time.monotonic(),
        duration_s=duration_s,
    )
    asyncio.create_task(_run_calibration(buffers, duration_s))
    return _status.to_dict()


async def run_calibration(
    buffers: Mapping[str, Deque[ParsedCSI]],
    duration_s: int,
) -> CalibrationStatus:
    """Backwards-compatible entry point. Prefer ``start_calibration``."""
    global _status
    if _lock.locked() or is_running():
        return _status
    _status = CalibrationStatus(
        state="starting",
        session_id=uuid.uuid4().hex,
        started_at=time.monotonic(),
        duration_s=duration_s,
    )
    return await _run_calibration(buffers, duration_s)


async def _run_calibration(
    buffers: Mapping[str, Deque[ParsedCSI]],
    duration_s: int,
) -> CalibrationStatus:
    global _baseline, _status

    async with _lock:
        try:
            _status.state = "warming"
            warmup_deadline = time.monotonic() + WARMUP_TIMEOUT_S
            while time.monotonic() < warmup_deadline:
                if any(
                    node != "tx" and len(buf) >= WINDOW
                    for node, buf in list(buffers.items())
                ):
                    break
                await asyncio.sleep(WARMUP_POLL_S)
            else:
                _status.state = "error"
                _status.error = (
                    "no RX buffers reached window size — UDP stream stalled"
                )
                return _status

            _status.state = "running"
            _status.started_at = time.monotonic()

            samples: Dict[str, list[float]] = defaultdict(list)
            end_at = _status.started_at + duration_s

            while time.monotonic() < end_at:
                for node, buf in list(buffers.items()):
                    if node == "tx" or len(buf) < WINDOW:
                        continue
                    samples[node].append(motion_score(buf, WINDOW))
                _status.samples = {k: len(v) for k, v in samples.items()}
                await asyncio.sleep(SAMPLE_INTERVAL_S)

            new_baseline = {
                node: float(sum(values) / len(values))
                for node, values in samples.items()
                if values
            }

            if not new_baseline:
                _status.state = "error"
                _status.error = (
                    "no samples collected — RX stopped streaming mid-run?"
                )
                return _status

            try:
                BASELINE_PATH.write_text(
                    json.dumps(
                        {
                            "baseline": new_baseline,
                            "duration_s": duration_s,
                            "recorded_at": time.time(),
                        },
                        indent=2,
                    )
                )
            except OSError as exc:
                _status.state = "error"
                _status.error = f"could not write baseline.json: {exc}"
                return _status

            _baseline = new_baseline
            _status.baseline = new_baseline
            _status.state = "ready"
            return _status
        except Exception as exc:  # noqa: BLE001 — surface any failure to UI
            _status.state = "error"
            _status.error = f"{type(exc).__name__}: {exc}"
            return _status
