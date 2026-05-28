import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingMultiSeries } from '@/hooks/useDriftingChartData';

export interface TrendSeries {
  name: string;
  data: number[];
  color?: string;
  smooth?: boolean;
}

interface TrendLineProps {
  series: TrendSeries[];
  labels: string[];
  height?: number;
  yFormatter?: (v: number) => string;
  showLegend?: boolean;
  fillPrimary?: boolean;
  animate?: boolean;
}

const PALETTE = ['#00D4FF', '#00FF88', '#FF8C00', '#9B30FF', '#33D8FF'];

export function TrendLine({
  series, labels, height = 180, yFormatter, showLegend = true, fillPrimary = true, animate = true,
}: TrendLineProps) {
  const seriesData = useMemo(() => series.map(s => s.data), [series]);
  const driftedData = useDriftingMultiSeries(seriesData, { enabled: animate, jitter: 2 });
  const driftedSeries = useMemo(
    () => series.map((s, i) => ({ ...s, data: driftedData[i] ?? s.data })),
    [series, driftedData],
  );

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis' },
    legend: showLegend && driftedSeries.length > 1 ? {
      data: driftedSeries.map(s => s.name),
      top: 0, right: 0,
      textStyle: { color: '#7ABBD0', fontSize: 9, fontFamily: "'JetBrains Mono'" },
    } : { show: false },
    grid: { left: 44, right: 12, top: showLegend && driftedSeries.length > 1 ? 24 : 12, bottom: 24 },
    xAxis: {
      type: 'category',
      data: labels,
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
    series: driftedSeries.map((s, i) => {
      const color = s.color ?? PALETTE[i % PALETTE.length];
      const isPrimary = i === 0;
      return {
        name: s.name,
        type: 'line',
        data: s.data,
        smooth: s.smooth ?? true,
        symbol: 'none',
        lineStyle: { color, width: 2 },
        itemStyle: { color },
        ...(isPrimary && fillPrimary ? {
          areaStyle: {
            color: {
              type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: hexToRgba(color, 0.28) },
                { offset: 1, color: hexToRgba(color, 0.02) },
              ],
            },
          },
        } : {}),
      };
    }),
  }), [driftedSeries, labels, yFormatter, showLegend, fillPrimary, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}

function hexToRgba(hex: string, alpha: number): string {
  const m = hex.replace('#', '');
  const r = parseInt(m.slice(0, 2), 16);
  const g = parseInt(m.slice(2, 4), 16);
  const b = parseInt(m.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
