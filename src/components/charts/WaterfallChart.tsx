import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingWaterfallSegments } from '@/hooks/useDriftingChartData';

export interface WaterfallSegment {
  label: string;
  delta: number;
}

interface WaterfallChartProps {
  segments: WaterfallSegment[];
  height?: number;
  unit?: string;
  animate?: boolean;
}

export function WaterfallChart({
  segments, height = 200, unit = '', animate = true,
}: WaterfallChartProps) {
  const driftedSegments = useDriftingWaterfallSegments(segments, { enabled: animate, jitter: 8 });

  const { categories, bases, increases, decreases } = useMemo(() => {
    const categories = driftedSegments.map(s => s.label);
    const bases: (number | string)[] = [];
    const increases: (number | string)[] = [];
    const decreases: (number | string)[] = [];
    let running = 0;
    for (const s of driftedSegments) {
      if (s.delta >= 0) {
        bases.push(running);
        increases.push(s.delta);
        decreases.push('-');
        running += s.delta;
      } else {
        running += s.delta;
        bases.push(running);
        increases.push('-');
        decreases.push(-s.delta);
      }
    }
    return { categories, bases, increases, decreases };
  }, [driftedSegments]);

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 44, right: 16, top: 16, bottom: 32 },
    xAxis: {
      type: 'category', data: categories,
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9, rotate: 20 },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9, formatter: (v: number) => `${v}${unit}` },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    series: [
      {
        name: 'base', type: 'bar', stack: 'wf',
        itemStyle: { color: 'transparent' },
        data: bases,
      },
      {
        name: 'increase', type: 'bar', stack: 'wf',
        itemStyle: { color: '#00FF88', borderRadius: [2, 2, 0, 0] },
        data: increases, barMaxWidth: 18,
      },
      {
        name: 'decrease', type: 'bar', stack: 'wf',
        itemStyle: { color: '#FF4500', borderRadius: [2, 2, 0, 0] },
        data: decreases, barMaxWidth: 18,
      },
    ],
  }), [categories, bases, increases, decreases, unit, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
