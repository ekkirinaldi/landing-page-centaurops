import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingPoints } from '@/hooks/useDriftingChartData';

export interface ScatterPoint {
  x: number;
  y: number;
  size?: number;
  label?: string;
  color?: string;
}

interface ScatterPlotProps {
  points: ScatterPoint[];
  xLabel?: string;
  yLabel?: string;
  height?: number;
  animate?: boolean;
}

export function ScatterPlot({
  points, xLabel, yLabel, height = 220, animate = true,
}: ScatterPlotProps) {
  const pointCoords = useMemo(() => points.map(p => ({ x: p.x, y: p.y })), [points]);
  const driftedCoords = useDriftingPoints(pointCoords, { enabled: animate, jitterX: 0.15, jitterY: 0.15 });
  const driftedPoints = useMemo(
    () => points.map((p, i) => ({ ...p, x: driftedCoords[i]?.x ?? p.x, y: driftedCoords[i]?.y ?? p.y })),
    [points, driftedCoords],
  );

  const option = useMemo(() => ({
    animation: animate,
    tooltip: {
      trigger: 'item',
      formatter: (p: { data: { value: [number, number]; label?: string } }) =>
        `${p.data.label ?? ''}<br/>${xLabel ?? 'x'}: ${p.data.value[0]}<br/>${yLabel ?? 'y'}: ${p.data.value[1]}`,
    },
    grid: { left: 44, right: 16, top: 16, bottom: 32 },
    xAxis: {
      type: 'value', name: xLabel,
      nameTextStyle: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    yAxis: {
      type: 'value', name: yLabel,
      nameTextStyle: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    series: [{
      type: 'scatter',
      data: driftedPoints.map(p => ({
        value: [p.x, p.y],
        label: p.label,
        symbolSize: p.size ?? 8,
        itemStyle: {
          color: p.color ?? '#00D4FF',
          shadowBlur: 6, shadowColor: 'rgba(0,212,255,0.55)',
        },
      })),
    }],
  }), [driftedPoints, xLabel, yLabel, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
