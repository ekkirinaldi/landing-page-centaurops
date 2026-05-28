import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EnergyCurvePoint } from '@/design-system/data';

interface EnergyAreaChartProps {
  data: EnergyCurvePoint[];
  height?: number;
  animate?: boolean;
}

export function EnergyAreaChart({ data, height = 180, animate = true }: EnergyAreaChartProps) {
  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis', formatter: (p: { dataIndex: number; value: number }[]) => `${p[0]?.dataIndex}:00  ${p[0]?.value?.toLocaleString()} kW` },
    grid: { left: 40, right: 12, top: 12, bottom: 24 },
    xAxis: {
      type: 'category',
      data: data.map(d => `${d.h}h`),
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9, interval: 3 },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9, formatter: (v: number) => `${(v/1000).toFixed(0)}k` },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'line',
        data: data.map(d => d.kw),
        smooth: true,
        lineStyle: { color: '#00D4FF', width: 2 },
        itemStyle: { color: '#00D4FF' },
        symbol: 'none',
        areaStyle: {
          color: {
            type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0,212,255,0.25)' },
              { offset: 1, color: 'rgba(0,212,255,0.02)' },
            ],
          },
        },
      },
    ],
  }), [data, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
