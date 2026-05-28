import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import type { ProjectedBuilding } from '@/types/building';

interface EnergyByBuildingProps {
  buildings: ProjectedBuilding[];
  height?: number;
  animate?: boolean;
}

export function EnergyByBuilding({ buildings, height = 200, animate = true }: EnergyByBuildingProps) {
  const sorted = useMemo(() =>
    [...buildings].sort((a, b) => b.live.energy - a.live.energy),
    [buildings]
  );

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
    grid: { left: 80, right: 40, top: 8, bottom: 8 },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9, formatter: (v: number) => `${(v/1000).toFixed(0)}k` },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    yAxis: {
      type: 'category',
      data: sorted.map(b => b.code),
      axisLabel: { color: '#7ABBD0', fontFamily: "'JetBrains Mono'", fontSize: 10 },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
      axisTick: { show: false },
    },
    series: [{
      type: 'bar',
      data: sorted.map(b => ({
        value: b.live.energy,
        itemStyle: {
          color: b.live.alerts > 2 ? '#FF4500' : b.live.alerts > 0 ? '#FF8C00' : '#00D4FF',
          borderRadius: [0, 2, 2, 0],
        },
      })),
      barMaxWidth: 12,
      label: {
        show: true, position: 'right',
        formatter: (p: { value: number }) => `${(p.value / 1000).toFixed(1)}k`,
        fontFamily: "'JetBrains Mono'", fontSize: 9, color: '#7ABBD0',
      },
    }],
  }), [sorted, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
