import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { mockTrend } from '@/design-system/data';

export default function IntelligenceReports() {
  return (
    <TopicScaffold
      title="REPORTS & BI"
      code="SCHEDULED REPORTS / EXPORTS / DASHBOARDS"
      kpis={[
        { label: 'Reports Ready', value: '7',            delta: 'Awaiting review',     deltaKind: 'neutral' },
        { label: 'Scheduled',     value: '14',           delta: 'Daily / weekly / monthly', deltaKind: 'neutral' },
        { label: 'Subscribers',   value: '48',           delta: 'Internal + tenant',   deltaKind: 'good' },
        { label: 'Avg. Gen Time', value: '8.2', unit: 's', delta: 'Last 30 days',      deltaKind: 'good' },
      ]}
      breakdownTitle="REPORT CATEGORIES"
      breakdown={[
        { label: 'EXECUTIVE SUMMARIES', pct: 28, color: 'cyan'  },
        { label: 'ENERGY & ESG',        pct: 22, color: 'cyan'  },
        { label: 'OPERATIONS',          pct: 18, color: 'green' },
        { label: 'TENANT REPORTS',      pct: 18, color: 'green' },
        { label: 'COMPLIANCE / AUDIT',  pct: 14, color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="GEN TIME" code="SEC · 30D">
            <TrendLine
              series={[{ name: 'Gen Time', data: mockTrend(30, 8, 2, 161), color: '#00D4FF' }]}
              labels={Array.from({ length: 30 }, (_, i) => `D-${29 - i}`)}
              height={200}
              yFormatter={v => `${v}s`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="CATEGORY MIX" code="ACTIVE">
            <Donut
              data={[
                { name: 'EXEC', value: 28 },
                { name: 'ENERGY', value: 22 },
                { name: 'OPS', value: 18 },
                { name: 'TENANT', value: 18 },
                { name: 'AUDIT', value: 14 },
              ]}
              centerLabel="REPORTS"
              centerValue="21"
              height={200}
            />
          </ChartCard>
          <ChartCard title="ON-TIME DELIVERY" code="LAST 30D">
            <GaugeChart value={94} max={100} label="ON-TIME %" unit="%" height={200} />
          </ChartCard>
          <ChartCard title="TOP SUBSCRIBERS" code="REPORTS DELIVERED">
            <RankedBar
              items={[
                { label: 'Executive Office', value: 48, color: '#00D4FF' },
                { label: 'Operations Team', value: 36, color: '#00D4FF' },
                { label: 'Tenant Reps', value: 28, color: '#00FF88' },
                { label: 'Finance', value: 22, color: '#00FF88' },
                { label: 'Compliance', value: 14, color: '#FF8C00' },
              ]}
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
