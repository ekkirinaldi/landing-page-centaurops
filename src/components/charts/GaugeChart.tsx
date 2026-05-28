import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface GaugeChartProps {
  value: number;
  max?: number;
  label?: string;
  unit?: string;
  height?: number;
  thresholds?: [number, string][];
  animate?: boolean;
}

const DEFAULT_THRESHOLDS: [number, string][] = [
  [0.6, '#00FF88'],
  [0.85, '#00D4FF'],
  [0.95, '#FF8C00'],
  [1, '#FF4500'],
];

export function GaugeChart({
  value, max = 100, label, unit, height = 200, thresholds = DEFAULT_THRESHOLDS, animate = true,
}: GaugeChartProps) {
  const option = useMemo(() => {
    const ratio = Math.max(0, Math.min(1, value / max));
    const colorStops: [number, string][] = thresholds.map(([t, c]) => [t, c]);
    let primary = colorStops[0][1];
    for (const [t, c] of colorStops) {
      if (ratio <= t) { primary = c; break; }
    }
    return {
      animation: animate,
      series: [{
        type: 'gauge',
        center: ['50%', '60%'],
        radius: '90%',
        startAngle: 200, endAngle: -20,
        min: 0, max,
        axisLine: {
          lineStyle: {
            width: 10,
            color: [[ratio, primary], [1, 'rgba(0,212,255,0.1)']],
          },
        },
        pointer: { show: false },
        axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
        data: [{ value, name: label ?? '' }],
        detail: {
          valueAnimation: animate,
          formatter: (v: number) => `${Math.round(v)}${unit ?? ''}`,
          color: primary, fontFamily: "'Chakra Petch'", fontSize: 22, fontWeight: 600,
          offsetCenter: [0, '10%'],
        },
        title: {
          offsetCenter: [0, '45%'], fontSize: 9, fontFamily: "'JetBrains Mono'", color: '#3A5470',
        },
      }],
    };
  }, [value, max, label, unit, thresholds, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
