import { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { useDriftingRadarValues } from '@/hooks/useDriftingChartData';

interface ESGRingsProps {
  carbon?: number;
  water?: number;
  waste?: number;
  height?: number;
  animate?: boolean;
}

export function ESGRings({
  carbon = 72, water = 68, waste = 84, height = 120, animate = true,
}: ESGRingsProps) {
  const drifted = useDriftingRadarValues([carbon, water, waste], { enabled: animate, jitter: 3 });
  const [driftCarbon, driftWater, driftWaste] = drifted;

  const option = useMemo(() => ({
    animation: animate,
    tooltip: { show: false },
    series: [
      {
        type: 'gauge', center: ['16%', '55%'], radius: '45%',
        startAngle: 200, endAngle: -20, min: 0, max: 100,
        data: [{ value: driftCarbon, name: 'CARBON', title: { show: true } }],
        axisLine: {
          lineStyle: { width: 6, color: [[driftCarbon / 100, '#00FF88'], [1, 'rgba(0,212,255,0.1)']] },
        },
        pointer: { show: false },
        axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
        detail: { valueAnimation: animate, formatter: '{value}%', color: '#00FF88', fontFamily: "'Chakra Petch'", fontSize: 13, fontWeight: 600, offsetCenter: [0, '20%'] },
        title: { offsetCenter: [0, '60%'], fontSize: 8, fontFamily: "'JetBrains Mono'", color: '#3A5470' },
      },
      {
        type: 'gauge', center: ['50%', '55%'], radius: '45%',
        startAngle: 200, endAngle: -20, min: 0, max: 100,
        data: [{ value: driftWater, name: 'WATER', title: { show: true } }],
        axisLine: {
          lineStyle: { width: 6, color: [[driftWater / 100, '#00D4FF'], [1, 'rgba(0,212,255,0.1)']] },
        },
        pointer: { show: false },
        axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
        detail: { valueAnimation: animate, formatter: '{value}%', color: '#00D4FF', fontFamily: "'Chakra Petch'", fontSize: 13, fontWeight: 600, offsetCenter: [0, '20%'] },
        title: { offsetCenter: [0, '60%'], fontSize: 8, fontFamily: "'JetBrains Mono'", color: '#3A5470' },
      },
      {
        type: 'gauge', center: ['84%', '55%'], radius: '45%',
        startAngle: 200, endAngle: -20, min: 0, max: 100,
        data: [{ value: driftWaste, name: 'WASTE', title: { show: true } }],
        axisLine: {
          lineStyle: { width: 6, color: [[driftWaste / 100, '#FF8C00'], [1, 'rgba(0,212,255,0.1)']] },
        },
        pointer: { show: false },
        axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
        detail: { valueAnimation: animate, formatter: '{value}%', color: '#FF8C00', fontFamily: "'Chakra Petch'", fontSize: 13, fontWeight: 600, offsetCenter: [0, '20%'] },
        title: { offsetCenter: [0, '60%'], fontSize: 8, fontFamily: "'JetBrains Mono'", color: '#3A5470' },
      },
    ],
  }), [driftCarbon, driftWater, driftWaste, animate]);

  return <ReactECharts option={option} style={{ height }} theme="centaurops" opts={{ renderer: 'svg' }} />;
}
