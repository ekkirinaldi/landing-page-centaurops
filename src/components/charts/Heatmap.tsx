import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingMatrix } from '@/hooks/useDriftingChartData';

interface HeatmapProps {
  matrix: number[][];
  xLabels: string[];
  yLabels: string[];
  height?: number;
  min?: number;
  max?: number;
  valueLabel?: string;
  animate?: boolean;
}

export function Heatmap({
  matrix, xLabels, yLabels, height = 220, min = 0, max = 100, valueLabel, animate = true,
}: HeatmapProps) {
  const driftedMatrix = useDriftingMatrix(matrix, { enabled: animate, jitter: 3 });

  const cells = useMemo(() => {
    const out: [number, number, number][] = [];
    for (let y = 0; y < driftedMatrix.length; y++) {
      for (let x = 0; x < driftedMatrix[y].length; x++) {
        out.push([x, y, driftedMatrix[y][x]]);
      }
    }
    return out;
  }, [driftedMatrix]);

  const option = useMemo(() => ({
    animation: animate,
    tooltip: {
      formatter: (p: { value: [number, number, number] }) =>
        `${yLabels[p.value[1]] ?? ''} · ${xLabels[p.value[0]] ?? ''}<br/>${valueLabel ?? 'Value'}: ${p.value[2]}`,
    },
    grid: { left: 60, right: 16, top: 12, bottom: 36 },
    xAxis: {
      type: 'category', data: xLabels, splitArea: { show: false },
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      axisLine: { show: false }, axisTick: { show: false },
    },
    yAxis: {
      type: 'category', data: yLabels, splitArea: { show: false },
      axisLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      axisLine: { show: false }, axisTick: { show: false },
    },
    visualMap: {
      min, max,
      calculable: false, show: false,
      inRange: { color: ['rgba(0,212,255,0.05)', 'rgba(0,212,255,0.45)', '#00D4FF', '#FF8C00', '#FF4500'] },
    },
    series: [{
      name: valueLabel ?? 'value',
      type: 'heatmap',
      data: cells,
      itemStyle: { borderColor: 'rgba(0,212,255,0.12)', borderWidth: 1 },
      progressive: 1000,
      animation: animate,
    }],
  }), [cells, xLabels, yLabels, min, max, valueLabel, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
