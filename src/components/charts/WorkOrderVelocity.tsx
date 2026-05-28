import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingMultiSeries } from '@/hooks/useDriftingChartData';

interface WorkOrderVelocityProps {
  height?: number;
  animate?: boolean;
}

function genWOHistory() {
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  });
  const created = days.map(() => Math.round(3 + Math.random() * 8));
  const closed  = days.map((_, i) => Math.round(created[i] * (0.6 + Math.random() * 0.35)));
  return { days, created, closed };
}

export function WorkOrderVelocity({ height = 140, animate = true }: WorkOrderVelocityProps) {
  const initial = useMemo(() => genWOHistory(), []);
  const driftedSeries = useDriftingMultiSeries([initial.created, initial.closed], { enabled: animate, jitter: 2 });
  const created = driftedSeries[0] ?? initial.created;
  const closed = driftedSeries[1] ?? initial.closed;
  const { days } = initial;

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { trigger: 'axis' },
    legend: {
      data: ['Created', 'Closed'],
      textStyle: { color: '#7ABBD0', fontSize: 9, fontFamily: "'JetBrains Mono'" },
      top: 0, right: 0,
    },
    grid: { left: 24, right: 8, top: 24, bottom: 20 },
    xAxis: {
      type: 'category', data: days,
      axisLabel: { color: '#3A5470', fontSize: 9, fontFamily: "'JetBrains Mono'", interval: 3 },
      axisLine: { lineStyle: { color: 'rgba(0,212,255,0.12)' } },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#3A5470', fontSize: 9, fontFamily: "'JetBrains Mono'" },
      splitLine: { lineStyle: { color: 'rgba(0,212,255,0.06)', type: 'dashed' } },
      axisLine: { show: false }, axisTick: { show: false },
    },
    series: [
      {
        name: 'Created', type: 'bar', data: created, barMaxWidth: 8,
        itemStyle: { color: 'rgba(0,212,255,0.5)', borderRadius: [2, 2, 0, 0] },
      },
      {
        name: 'Closed', type: 'bar', data: closed, barMaxWidth: 8,
        itemStyle: { color: '#00FF88', borderRadius: [2, 2, 0, 0] },
      },
    ],
  }), [days, created, closed, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
