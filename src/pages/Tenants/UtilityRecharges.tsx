import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { StackedArea } from '@/components/charts/StackedArea';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { mockTrend, mockMultiSeries } from '@/design-system/data';

export default function TenantsUtilityRecharges() {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const cycle = mockTrend(12, 140, 18, 109);
  const comp = mockMultiSeries(3, 12, 30, 6, 113);

  return (
    <TopicScaffold
      title="UTILITY RECHARGES"
      code="METERING / BILLING / PASS-THROUGH"
      kpis={[
        { label: 'Cycle Billed',  value: '142', unit: 'M IDR', delta: 'Current period',       deltaKind: 'neutral' },
        { label: 'Collections',   value: '96', unit: '%',     delta: '4% in dispute',         deltaKind: 'neutral' },
        { label: 'Sub-Meters',    value: '618',                delta: 'Across portfolio',     deltaKind: 'neutral' },
        { label: 'Anomalies',     value: '3',                  delta: 'Flagged for review',   deltaKind: 'bad' },
      ]}
      breakdownTitle="RECHARGE COMPOSITION"
      breakdown={[
        { label: 'ELECTRICITY (kWh)',  pct: 62, color: 'cyan'  },
        { label: 'WATER (kL)',         pct: 18, color: 'cyan'  },
        { label: 'GAS',                pct: 8,  color: 'green' },
        { label: 'COOLING (RTH)',      pct: 8,  color: 'amber' },
        { label: 'OTHERS',             pct: 4,  color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="MONTHLY CYCLE" code="M IDR · 12M">
            <TrendLine
              series={[{ name: 'Billed', data: cycle, color: '#00D4FF' }]}
              labels={months}
              height={200}
              yFormatter={v => `${v}M`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="COMPOSITION" code="STACK · 12M">
            <StackedArea
              series={[
                { name: 'Electricity', data: comp[0], color: '#00D4FF' },
                { name: 'Water', data: comp[1], color: '#00FF88' },
                { name: 'Gas/Other', data: comp[2], color: '#FF8C00' },
              ]}
              labels={months}
              height={200}
            />
          </ChartCard>
          <ChartCard title="ANOMALY MAP" code="USAGE × Δ">
            <ScatterPlot
              points={[
                { x: 1200, y: 8, size: 12, label: 'AGB-01 L24', color: '#FF4500' },
                { x: 800, y: 3, size: 9, label: 'EQT-09 L12' },
                { x: 1850, y: 12, size: 16, label: 'TRT-28 L44', color: '#FF8C00' },
                { x: 540, y: 2, size: 8, label: 'PPO-04 L18' },
                { x: 920, y: 4, size: 10, label: 'ENG-14 L28' },
                { x: 1400, y: 9, size: 14, label: 'PPM-03 L3', color: '#FF8C00' },
              ]}
              xLabel="kWh"
              yLabel="Δ %"
              height={220}
            />
          </ChartCard>
          <ChartCard title="SUB-METER COVERAGE" code="618 / 700">
            <GaugeChart value={88} max={100} label="COVERAGE %" unit="%" height={200} />
          </ChartCard>
          <ChartCard title="TOP-N RECHARGE" code="BY TENANT">
            <RankedBar
              items={[
                { label: 'BANK MEGA', value: 18, color: '#00D4FF' },
                { label: 'GOJEK', value: 14, color: '#00D4FF' },
                { label: 'ASTRA INTL', value: 12, color: '#00D4FF' },
                { label: 'PT ABC', value: 9, color: '#00FF88' },
                { label: 'CARREFOUR', value: 8, color: '#00FF88' },
              ]}
              valueFormatter={v => `${v}M`}
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
