import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingCalendar } from '@/hooks/useDriftingChartData';

interface CalendarHeatmapProps {
  data: { date: string; value: number }[];
  height?: number;
  range?: [string, string];
  animate?: boolean;
}

export function CalendarHeatmap({
  data, height = 160, range, animate = true,
}: CalendarHeatmapProps) {
  const driftedData = useDriftingCalendar(data, { enabled: animate, jitter: 2 });

  const computedRange = useMemo(() => {
    if (range) return range;
    if (driftedData.length === 0) {
      const y = new Date().getFullYear();
      return [`${y}-01-01`, `${y}-12-31`] as [string, string];
    }
    return [driftedData[0].date, driftedData[driftedData.length - 1].date] as [string, string];
  }, [range, driftedData]);

  const max = useMemo(() => Math.max(1, ...driftedData.map(d => d.value)), [driftedData]);

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { formatter: (p: { value: [string, number] }) => `${p.value[0]}: ${p.value[1]}` },
    visualMap: {
      min: 0, max,
      show: false,
      inRange: { color: ['rgba(0,212,255,0.06)', 'rgba(0,212,255,0.45)', '#00D4FF', '#FF8C00'] },
    },
    calendar: {
      top: 24, left: 30, right: 12, bottom: 12,
      range: computedRange,
      cellSize: ['auto', 14],
      splitLine: { show: false },
      itemStyle: { color: 'transparent', borderColor: 'rgba(0,212,255,0.1)', borderWidth: 1 },
      dayLabel: { color: '#3A5470', fontFamily: "'JetBrains Mono'", fontSize: 8 },
      monthLabel: { color: '#7ABBD0', fontFamily: "'JetBrains Mono'", fontSize: 9 },
      yearLabel: { show: false },
    },
    series: [{
      type: 'heatmap',
      coordinateSystem: 'calendar',
      data: driftedData.map(d => [d.date, d.value]),
    }],
  }), [driftedData, computedRange, max, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
