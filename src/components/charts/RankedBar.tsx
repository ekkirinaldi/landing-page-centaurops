import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingRankedItems } from '@/hooks/useDriftingChartData';

export interface RankedBarItem {
  label: string;
  value: number;
  color?: string;
}

interface RankedBarProps {
  items: RankedBarItem[];
  height?: number;
  unit?: string;
  valueFormatter?: (v: number) => string;
  maxItems?: number;
  animate?: boolean;
}

export function RankedBar({
  items, height = 200, unit, valueFormatter, maxItems = 10, animate = true,
}: RankedBarProps) {
  const driftedItems = useDriftingRankedItems(items, { enabled: animate, jitter: 2 });
  const sorted = useMemo(() =>
    [...driftedItems].sort((a, b) => b.value - a.value).slice(0, maxItems),
    [driftedItems, maxItems],
  );

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
    grid: { left: 88, right: 48, top: 8, bottom: 8 },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9,
        formatter: valueFormatter ?? ((v: number) => `${v}${unit ?? ''}`),
      },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    yAxis: {
      type: 'category',
      inverse: true,
      data: sorted.map(s => s.label),
      axisLabel: { color: '#7ABBD0', fontFamily: "'JetBrains Mono'", fontSize: 10 },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
      axisTick: { show: false },
    },
    series: [{
      type: 'bar',
      data: sorted.map(s => ({
        value: s.value,
        itemStyle: { color: s.color ?? '#00D4FF', borderRadius: [0, 2, 2, 0] },
      })),
      barMaxWidth: 12,
      label: {
        show: true, position: 'right',
        formatter: (p: { value: number }) => valueFormatter ? valueFormatter(p.value) : `${p.value}${unit ?? ''}`,
        fontFamily: "'JetBrains Mono'", fontSize: 9, color: '#7ABBD0',
      },
    }],
  }), [sorted, unit, valueFormatter, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
