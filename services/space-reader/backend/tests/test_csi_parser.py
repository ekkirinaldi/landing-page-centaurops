"""Regression test for the CSI line parser using a synthetic fixture."""

from __future__ import annotations

import numpy as np

from csi_parser import parse_csi_line


def _make_line(node: str = "rx_1", rssi: int = -42) -> str:
    iq_pairs = list(range(1, 129))
    bracket = "[" + " ".join(str(v) for v in iq_pairs) + "]"
    return f"node_id={node},CSI_DATA,STA,8c:aa:b5:00:00:01,{rssi},11,1,0,0,0,0,0,0,0,0,{bracket}"


def test_parses_valid_line():
    result = parse_csi_line(_make_line())
    assert result is not None
    assert result["node"] == "rx_1"
    assert result["rssi"] == -42
    assert result["amps"].shape == (64,)
    assert np.isclose(result["amps"][0], np.sqrt(1**2 + 2**2))


def test_rejects_garbage_line():
    assert parse_csi_line("hello world") is None
    assert parse_csi_line("node_id=rx_1,CSI_DATA,too,few,values") is None


def test_handles_missing_node_id_prefix():
    line = "CSI_DATA,STA,mac,-50,11,1,0,0,0,0,0,0,0,0,[" + " ".join("1" for _ in range(128)) + "]"
    result = parse_csi_line(line)
    assert result is not None
    assert result["node"] == "unknown"
