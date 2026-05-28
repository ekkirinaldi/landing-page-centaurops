import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingHistogramBins } from '@/hooks/useDriftingChartData';

interface HistogramProps {
  bins: { label: string; count: number }[];
  height?: number;
  color?: string;
  animate?: boolean;
}

export function Histogram({ bins, height = 180, color = '#00D4FF', animate = true }: HistogramProps) {
  const driftedBins = useDriftingHistogramBins(bins, { enabled: animate, jitter: 3 });

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 36, right: 12, top: 12, bottom: 28 },
    xAxis: {
      type: 'category', data: driftedBins.map(b => b.label),
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    series: [{
      type: 'bar',
      data: driftedBins.map(b => b.count),
      itemStyle: { color, borderRadius: [2, 2, 0, 0] },
      barCategoryGap: '12%',
    }],
  }), [driftedBins, color, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
