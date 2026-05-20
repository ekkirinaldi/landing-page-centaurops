interface SparkProps {
  data: number[];
  color?: string;
  fill?: boolean;
  width?: number;
  height?: number;
}

export function Spark({ data, color = 'var(--co-cyan-400)', fill = true, width = 80, height = 24 }: SparkProps) {
  if (!data.length) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);

  const points = data.map((v, i) => [i * step, height - ((v - min) / range) * (height - 2) - 1]);
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const fillPath = `${path} L${points[points.length - 1][0]},${height} L0,${height} Z`;

  return (
    <svg width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      {fill && <path d={fillPath} fill={color} fillOpacity={0.15} />}
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} />
    </svg>
  );
}
