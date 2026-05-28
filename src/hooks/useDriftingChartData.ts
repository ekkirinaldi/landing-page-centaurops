import { useState, useEffect, useRef } from 'react';
import {
  driftSeries,
  driftMatrix,
  driftSlices,
  driftPoints,
  driftRadarValues,
  driftCalendar,
  driftHistogramBins,
  driftWaterfallSegments,
  driftSankeyLinks,
  type DriftSlice,
} from '@/utils/chartDrift';

interface DriftOptions {
  jitter?: number;
  intervalMs?: number;
  enabled?: boolean;
}

const DEFAULT_INTERVAL = 5000;

export function useDriftingSeries(initial: number[], options: DriftOptions = {}): number[] {
  const { jitter = 2, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftSeries(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingMatrix(initial: number[][], options: DriftOptions = {}): number[][] {
  const { jitter = 3, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftMatrix(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingSlices(initial: DriftSlice[], options: DriftOptions = {}): DriftSlice[] {
  const { jitter = 2, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftSlices(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingPoints(
  initial: { x: number; y: number }[],
  options: DriftOptions & { jitterX?: number; jitterY?: number } = {},
): { x: number; y: number }[] {
  const {
    jitterX = 0.15,
    jitterY = 0.15,
    intervalMs = DEFAULT_INTERVAL,
    enabled = true,
  } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftPoints(prev, jitterX, jitterY));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitterX, jitterY, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingRadarValues(initial: number[], options: DriftOptions = {}): number[] {
  const { jitter = 4, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftRadarValues(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingCalendar(
  initial: { date: string; value: number }[],
  options: DriftOptions = {},
): { date: string; value: number }[] {
  const { jitter = 2, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftCalendar(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingHistogramBins(
  initial: { label: string; count: number }[],
  options: DriftOptions = {},
): { label: string; count: number }[] {
  const { jitter = 3, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftHistogramBins(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingWaterfallSegments(
  initial: { label: string; delta: number }[],
  options: DriftOptions = {},
): { label: string; delta: number }[] {
  const { jitter = 8, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftWaterfallSegments(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingMultiSeries(initial: number[][], options: DriftOptions = {}): number[][] {
  const { jitter = 2, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => prev.map(s => driftSeries(s, jitter)));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingSankeyLinks(
  initial: { source: string; target: string; value: number }[],
  options: DriftOptions = {},
): { source: string; target: string; value: number }[] {
  const { jitter = 3, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev => driftSankeyLinks(prev, jitter));
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}

export function useDriftingRankedItems<T extends { value: number }>(
  initial: T[],
  options: DriftOptions = {},
): T[] {
  const { jitter = 2, intervalMs = DEFAULT_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(initial);
  const initialRef = useRef(initial);

  useEffect(() => {
    initialRef.current = initial;
    setData(initial);
  }, [initial]);

  useEffect(() => {
    if (!enabled) {
      setData(initialRef.current);
      return;
    }
    const id = setInterval(() => {
      setData(prev =>
        prev.map(item => ({
          ...item,
          value: Math.max(0, item.value + Math.round((Math.random() - 0.5) * jitter * 2)),
        })),
      );
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, jitter, intervalMs]);

  return enabled ? data : initial;
}
