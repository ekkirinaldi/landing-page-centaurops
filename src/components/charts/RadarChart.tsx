import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingMultiSeries } from '@/hooks/useDriftingChartData';

export interface RadarIndicator {
  name: string;
  max: number;
}

export interface RadarSeries {
  name: string;
  value: number[];
  color?: string;
}

interface RadarChartProps {
  indicators: RadarIndicator[];
  series: RadarSeries[];
  height?: number;
  animate?: boolean;
}

const PALETTE = ['#00D4FF', '#00FF88', '#FF8C00', '#9B30FF'];

export function RadarChart({ indicators, series, height = 220, animate = true }: RadarChartProps) {
  const seriesValues = useMemo(() => series.map(s => s.value), [series]);
  const driftedValues = useDriftingMultiSeries(seriesValues, { enabled: animate, jitter: 4 });
  const driftedSeries = useMemo(
    () => series.map((s, i) => ({ ...s, value: driftedValues[i] ?? s.value })),
    [series, driftedValues],
  );

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'item' },
    legend: driftedSeries.length > 1 ? {
      data: driftedSeries.map(s => s.name),
      top: 0, right: 0,
      textStyle: { color: '#7ABBD0', fontSize: 9, fontFamily: "'JetBrains Mono'" },
    } : { show: false },
    radar: {
      indicator: indicators,
      shape: 'polygon',
      center: ['50%', driftedSeries.length > 1 ? '55%' : '50%'],
      radius: '62%',
      splitNumber: 4,
      axisName: { color: '#7ABBD0', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.18)' } },
      splitArea: { areaStyle: { color: ['rgba(0,212,255,0.02)', 'rgba(0,212,255,0.05)'] } },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.18)' } },
    },
    series: [{
      type: 'radar',
      symbol: 'circle', symbolSize: 4,
      data: driftedSeries.map((s, i) => ({
        name: s.name,
        value: s.value,
        lineStyle: { color: s.color ?? PALETTE[i % PALETTE.length], width: 2 },
        itemStyle: { color: s.color ?? PALETTE[i % PALETTE.length] },
        areaStyle: { color: hexToRgba(s.color ?? PALETTE[i % PALETTE.length], 0.18) },
      })),
    }],
  }), [indicators, driftedSeries, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}

function hexToRgba(hex: string, alpha: number): string {
  const m = hex.replace('#', '');
  const r = parseInt(m.slice(0, 2), 16);
  const g = parseInt(m.slice(2, 4), 16);
  const b = parseInt(m.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
