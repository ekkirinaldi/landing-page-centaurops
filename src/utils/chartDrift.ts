export function driftSeries(data: number[], jitter: number): number[] {
  if (data.length === 0) return data;
  const last = data[data.length - 1];
  const next = Math.max(0, last + (Math.random() - 0.5) * jitter * 2);
  return [...data.slice(1), Math.round(next * 100) / 100];
}

export function driftMatrix(matrix: number[][], jitter: number): number[][] {
  return matrix.map(row =>
    row.map(v => {
      const delta = Math.round((Math.random() - 0.5) * jitter * 2);
      return Math.max(0, v + delta);
    }),
  );
}

export interface DriftSlice {
  name: string;
  value: number;
}

export function driftSlices(data: DriftSlice[], jitter: number): DriftSlice[] {
  if (data.length === 0) return data;
  const total = data.reduce((s, d) => s + d.value, 0);
  if (total <= 0) return data;

  const adjusted = data.map(d => {
    const delta = Math.round((Math.random() - 0.5) * jitter * 2);
    return { ...d, value: Math.max(1, d.value + delta) };
  });
  const newTotal = adjusted.reduce((s, d) => s + d.value, 0);
  return adjusted.map(d => ({
    ...d,
    value: Math.max(1, Math.round((d.value / newTotal) * total)),
  }));
}

export function driftPoints(
  points: { x: number; y: number }[],
  jitterX: number,
  jitterY: number,
): { x: number; y: number }[] {
  return points.map(p => ({
    x: Math.round((p.x + (Math.random() - 0.5) * jitterX) * 100) / 100,
    y: Math.round((p.y + (Math.random() - 0.5) * jitterY) * 100) / 100,
  }));
}

export function driftRadarValues(values: number[], jitter: number): number[] {
  return values.map(v =>
    Math.max(0, Math.min(100, Math.round(v + (Math.random() - 0.5) * jitter * 2))),
  );
}

export function driftCalendar(
  data: { date: string; value: number }[],
  jitter: number,
): { date: string; value: number }[] {
  if (data.length === 0) return data;
  const copy = data.map(d => ({ ...d }));
  const idx = Math.floor(Math.random() * copy.length);
  copy[idx] = {
    ...copy[idx],
    value: Math.max(0, copy[idx].value + Math.round((Math.random() - 0.5) * jitter * 2)),
  };
  return copy;
}

export function driftHistogramBins(
  bins: { label: string; count: number }[],
  jitter: number,
): { label: string; count: number }[] {
  return bins.map(b => ({
    ...b,
    count: Math.max(0, b.count + Math.round((Math.random() - 0.5) * jitter * 2)),
  }));
}

export function driftSankeyLinks(
  links: { source: string; target: string; value: number }[],
  jitter: number,
): { source: string; target: string; value: number }[] {
  return links.map(l => ({
    ...l,
    value: Math.max(1, l.value + Math.round((Math.random() - 0.5) * jitter * 2)),
  }));
}

export function driftMultiSeries(series: number[][], jitter: number): number[][] {
  return series.map(s => driftSeries(s, jitter));
}

export function driftWaterfallSegments(
  segments: { label: string; delta: number }[],
  jitter: number,
): { label: string; delta: number }[] {
  return segments.map(s => ({
    ...s,
    delta: Math.round(s.delta + (Math.random() - 0.5) * jitter * 2),
  }));
}
