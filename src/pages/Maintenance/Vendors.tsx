import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { RadarChart } from '@/components/charts/RadarChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { WaterfallChart } from '@/components/charts/WaterfallChart';
import { mockTrend } from '@/design-system/data';

export default function MaintenanceVendors() {
  return (
    <TopicScaffold
      title="VENDORS & CONTRACTS"
      code="SLA / CONTRACT VALUE / COMPLIANCE"
      kpis={[
        { label: 'Active Vendors', value: '12',             delta: '2 onboarding',         deltaKind: 'neutral' },
        { label: 'SLA Compliance', value: '88', unit: '%',  delta: '1 vendor at risk',     deltaKind: 'neutral' },
        { label: 'Contracts',      value: '24',             delta: '3 renewing ≤60d',      deltaKind: 'neutral' },
        { label: 'Spend YTD',      value: '8.4', unit: 'B IDR', delta: 'Within budget',    deltaKind: 'good' },
      ]}
      breakdownTitle="SPEND BY VENDOR SEGMENT"
      breakdown={[
        { label: 'MECHANICAL CONTRACTORS', pct: 38, color: 'cyan'  },
        { label: 'ELECTRICAL CONTRACTORS', pct: 22, color: 'cyan'  },
        { label: 'CLEANING & FACILITIES',  pct: 16, color: 'green' },
        { label: 'SECURITY',               pct: 14, color: 'green' },
        { label: 'CONSUMABLES SUPPLY',     pct: 10, color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="SLA TREND" code="% · 12W">
            <TrendLine
              series={[{ name: 'SLA', data: mockTrend(12, 88, 4, 61), color: '#00D4FF' }]}
              labels={Array.from({ length: 12 }, (_, i) => `W${i + 1}`)}
              height={200}
              yFormatter={v => `${v}%`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="SPEND DISTRIBUTION" code="B IDR · YTD">
            <Donut
              data={[
                { name: 'MECH', value: 38 },
                { name: 'ELEC', value: 22 },
                { name: 'CLEAN', value: 16 },
                { name: 'SEC', value: 14 },
                { name: 'CONSUM', value: 10 },
              ]}
              centerLabel="SPEND"
              centerValue="8.4B"
              height={200}
            />
          </ChartCard>
          <ChartCard title="VENDOR SCORECARD" code="MULTI-AXIS">
            <RadarChart
              indicators={[
                { name: 'SLA', max: 100 },
                { name: 'COST', max: 100 },
                { name: 'QUALITY', max: 100 },
                { name: 'SAFETY', max: 100 },
                { name: 'RESPONSE', max: 100 },
              ]}
              series={[
                { name: 'Trane Asia', value: [94, 78, 88, 92, 90] },
                { name: 'PT Triguna', value: [64, 70, 72, 78, 60], color: '#FF8C00' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="CONTRACT EXPIRY" code="DAYS TO RENEWAL">
            <RankedBar
              items={[
                { label: 'Trane Asia', value: 18, color: '#FF8C00' },
                { label: 'Otis Indonesia', value: 42, color: '#00D4FF' },
                { label: 'HID Mitra', value: 88, color: '#00FF88' },
                { label: 'Axis Indonesia', value: 156, color: '#00FF88' },
                { label: 'Siemens BT', value: 240, color: '#00FF88' },
              ]}
              unit="d"
              height={200}
            />
          </ChartCard>
          <ChartCard title="SPEND WATERFALL" code="QoQ Δ M IDR">
            <WaterfallChart
              segments={[
                { label: 'Q1 BASE', delta: 1800 },
                { label: 'MECH +', delta: 240 },
                { label: 'ELEC −', delta: -120 },
                { label: 'NEW SLA', delta: 95 },
                { label: 'CLOSEOUT', delta: -60 },
              ]}
              unit="M"
              height={220}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
