import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Histogram } from '@/components/charts/Histogram';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { Donut } from '@/components/charts/Donut';
import { Heatmap } from '@/components/charts/Heatmap';
import { mockTrend, mockHeatmap } from '@/design-system/data';

export default function TenantsServiceRequests() {
  return (
    <TopicScaffold
      title="SERVICE REQUESTS"
      code="TENANT-RAISED TICKETS / SLA"
      kpis={[
        { label: 'Open Tickets',  value: '23',           delta: '8 awaiting triage',     deltaKind: 'neutral' },
        { label: 'SLA Adherence', value: '91', unit: '%', delta: 'Last 30 days',         deltaKind: 'good' },
        { label: 'Avg. Response', value: '38', unit: 'min', delta: 'First touch',        deltaKind: 'good' },
        { label: 'CSAT Score',    value: '4.6', unit: '/ 5', delta: 'Post-resolution',   deltaKind: 'good' },
      ]}
      breakdownTitle="REQUESTS BY CATEGORY"
      breakdown={[
        { label: 'HVAC COMFORT',        pct: 34, color: 'cyan'  },
        { label: 'ACCESS & SECURITY',   pct: 22, color: 'cyan'  },
        { label: 'CLEANING & FACILITIES', pct: 18, color: 'green' },
        { label: 'IT / CONNECTIVITY',   pct: 14, color: 'amber' },
        { label: 'OTHERS',              pct: 12, color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="TICKET VOLUME" code="14D">
            <TrendLine
              series={[{ name: 'Tickets', data: mockTrend(14, 18, 5, 83), color: '#00D4FF' }]}
              labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
              height={200}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="RESPONSE TIME" code="MIN · DIST">
            <Histogram
              bins={[
                { label: '<15m', count: 8 },
                { label: '15–30', count: 14 },
                { label: '30–60', count: 11 },
                { label: '1–2h', count: 6 },
                { label: '>2h', count: 3 },
              ]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="CSAT" code="POST-RESOLUTION">
            <GaugeChart value={92} max={100} label="CSAT × 20" unit="%" height={200} />
          </ChartCard>
          <ChartCard title="CATEGORY MIX" code="OPEN TICKETS">
            <Donut
              data={[
                { name: 'HVAC', value: 34 },
                { name: 'ACCESS', value: 22 },
                { name: 'CLEAN', value: 18 },
                { name: 'IT', value: 14 },
                { name: 'OTHER', value: 12 },
              ]}
              centerLabel="OPEN"
              centerValue="23"
              height={200}
            />
          </ChartCard>
          <ChartCard title="SLA HEATMAP" code="HOUR × DAY">
            <Heatmap
              matrix={mockHeatmap(7, 24, 89)}
              xLabels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              yLabels={['MON','TUE','WED','THU','FRI','SAT','SUN']}
              height={220}
              valueLabel="breach risk"
            />
          </ChartCard>
        </>
      )}
    />
  );
}
