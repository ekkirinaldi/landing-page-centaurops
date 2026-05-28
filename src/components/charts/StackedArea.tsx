import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingMultiSeries } from '@/hooks/useDriftingChartData';

export interface StackedSeries {
  name: string;
  data: number[];
  color?: string;
}

interface StackedAreaProps {
  series: StackedSeries[];
  labels: string[];
  height?: number;
  yFormatter?: (v: number) => string;
  animate?: boolean;
}

const PALETTE = ['#00D4FF', '#00FF88', '#FF8C00', '#9B30FF', '#FF4500', '#33D8FF'];

export function StackedArea({ series, labels, height = 180, yFormatter, animate = true }: StackedAreaProps) {
  const seriesData = useMemo(() => series.map(s => s.data), [series]);
  const driftedData = useDriftingMultiSeries(seriesData, { enabled: animate, jitter: 2 });
  const driftedSeries = useMemo(
    () => series.map((s, i) => ({ ...s, data: driftedData[i] ?? s.data })),
    [series, driftedData],
  );

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis' },
    legend: {
      data: driftedSeries.map(s => s.name),
      top: 0, right: 0,
      textStyle: { color: '#7ABBD0', fontSize: 9, fontFamily: "'JetBrains Mono'" },
    },
    grid: { left: 44, right: 12, top: 24, bottom: 24 },
    xAxis: {
      type: 'category', data: labels,
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9, interval: Math.max(0, Math.floor(labels.length / 8) - 1) },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9,
        formatter: yFormatter ?? ((v: number) => `${v}`),
      },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    series: driftedSeries.map((s, i) => ({
      name: s.name,
      type: 'line',
      stack: 'total',
      data: s.data,
      smooth: true,
      symbol: 'none',
      lineStyle: { width: 1, color: s.color ?? PALETTE[i % PALETTE.length] },
      areaStyle: { opacity: 0.6, color: s.color ?? PALETTE[i % PALETTE.length] },
    })),
  }), [driftedSeries, labels, yFormatter, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
