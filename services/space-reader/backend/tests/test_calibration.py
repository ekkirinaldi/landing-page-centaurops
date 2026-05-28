"""Calibration state-machine coverage: warmup timeout, happy path, locking."""

from __future__ import annotations

import asyncio
import json
from collections import deque
from pathlib import Path

import numpy as np
import pytest

import calibration
from config import WINDOW


@pytest.fixture(autouse=True)
def _reset_state(monkeypatch, tmp_path: Path):
    """Each test starts with a fresh status, fresh lock, and a writable baseline path."""
    monkeypatch.setattr(calibration, "_status", calibration.CalibrationStatus())
    monkeypatch.setattr(calibration, "_lock", asyncio.Lock())
    monkeypatch.setattr(calibration, "_baseline", {})
    monkeypatch.setattr(calibration, "BASELINE_PATH", tmp_path / "baseline.json")
    # Speed the warmup / sampling cadence so tests run in <1s.
    monkeypatch.setattr(calibration, "WARMUP_TIMEOUT_S", 0.3)
    monkeypatch.setattr(calibration, "WARMUP_POLL_S", 0.02)
    monkeypatch.setattr(calibration, "SAMPLE_INTERVAL_S", 0.02)


def _make_sample(node: str = "rx_1") -> dict:
    return {"node": node, "rssi": -40, "amps": np.arange(64, dtype=float)}


def _full_buffer(node: str = "rx_1"):
    buf = deque(maxlen=WINDOW)
    for _ in range(WINDOW):
        buf.append(_make_sample(node))
    return buf


async def _wait_for_terminal(timeout_s: float = 3.0) -> dict:
    deadline = asyncio.get_event_loop().time() + timeout_s
    while asyncio.get_event_loop().time() < deadline:
        snap = calibration.status_dict()
        if snap["state"] in ("ready", "error"):
            return snap
        await asyncio.sleep(0.02)
    return calibration.status_dict()


def test_starting_state_visible_synchronously():
    """start_calibration must stamp 'starting' before returning."""

    async def scenario():
        buffers = {"rx_1": _full_buffer()}
        status = calibration.start_calibration(buffers, duration_s=1)
        assert status is not None
        assert status["state"] == "starting"
        assert status["session_id"]
        assert calibration.is_running()
        # Drain the scheduled task so it doesn't outlive the test.
        await _wait_for_terminal()

    asyncio.run(scenario())


def test_concurrent_start_returns_none():
    """A second call while a run is in flight must return None."""

    async def scenario():
        buffers = {"rx_1": _full_buffer()}
        first = calibration.start_calibration(buffers, duration_s=1)
        assert first is not None
        second = calibration.start_calibration(buffers, duration_s=1)
        assert second is None
        await _wait_for_terminal()

    asyncio.run(scenario())


def test_warmup_timeout_errors_fast():
    """No buffer ever reaches WINDOW → error within WARMUP_TIMEOUT_S, not duration_s."""

    async def scenario():
        buffers: dict = {"rx_1": deque(maxlen=WINDOW)}  # empty
        calibration.start_calibration(buffers, duration_s=10)
        snap = await _wait_for_terminal(timeout_s=2.0)
        assert snap["state"] == "error", snap
        assert snap["error"] is not None
        assert "UDP" in snap["error"] or "window" in snap["error"]

    asyncio.run(scenario())


def test_happy_path_writes_baseline():
    """Full buffers + short duration → 'ready' state and baseline.json written."""

    async def scenario():
        buffers = {"rx_1": _full_buffer("rx_1"), "rx_2": _full_buffer("rx_2")}
        calibration.start_calibration(buffers, duration_s=1)
        snap = await _wait_for_terminal(timeout_s=3.0)
        assert snap["state"] == "ready", snap
        assert set(snap["baseline"].keys()) == {"rx_1", "rx_2"}
        assert calibration.BASELINE_PATH.exists()
        data = json.loads(calibration.BASELINE_PATH.read_text())
        assert set(data["baseline"].keys()) == {"rx_1", "rx_2"}

    asyncio.run(scenario())


def test_tx_buffer_ignored():
    """tx node is sensing source, not a sensor — must not appear in baseline."""

    async def scenario():
        buffers = {"tx": _full_buffer("tx"), "rx_1": _full_buffer("rx_1")}
        calibration.start_calibration(buffers, duration_s=1)
        snap = await _wait_for_terminal(timeout_s=3.0)
        assert snap["state"] == "ready", snap
        assert "tx" not in snap["baseline"]
        assert "rx_1" in snap["baseline"]

    asyncio.run(scenario())


def test_status_dict_progress_clamped():
    """Progress is in [0, 1] even when elapsed > duration."""
    calibration._status = calibration.CalibrationStatus(
        state="running",
        session_id="abc",
        started_at=0.0,  # very old
        duration_s=10,
    )
    snap = calibration.status_dict()
    assert 0.0 <= snap["progress"] <= 1.0
