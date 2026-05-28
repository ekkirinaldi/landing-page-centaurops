import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { Histogram } from '@/components/charts/Histogram';
import { CalendarHeatmap } from '@/components/charts/CalendarHeatmap';
import { mockTrend, mockCalendar } from '@/design-system/data';

export default function MaintenancePreventive() {
  return (
    <TopicScaffold
      title="PREVENTIVE MAINTENANCE"
      code="SCHEDULED PM / FREQUENCY-BASED TASKS"
      kpis={[
        { label: 'PM Compliance', value: '92', unit: '%', delta: 'Last 30 days',         deltaKind: 'good' },
        { label: 'Due This Week', value: '34',           delta: '6 cross-portfolio',     deltaKind: 'neutral' },
        { label: 'Overdue PMs',   value: '4',            delta: 'Escalation pending',    deltaKind: 'bad' },
        { label: 'Avg. Lead',     value: '2.4', unit: 'd', delta: 'Schedule → close',    deltaKind: 'good' },
      ]}
      breakdownTitle="UPCOMING PMS BY DOMAIN"
      breakdown={[
        { label: 'HVAC & MECHANICAL', pct: 42, color: 'cyan'  },
        { label: 'ELECTRICAL',        pct: 22, color: 'cyan'  },
        { label: 'PLUMBING',          pct: 14, color: 'green' },
        { label: 'FIRE & LIFE SAFETY',pct: 12, color: 'amber' },
        { label: 'VERTICAL TRANSPORT',pct: 10, color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="COMPLIANCE TREND" code="% · 12W">
            <TrendLine
              series={[{ name: 'Compliance', data: mockTrend(12, 91, 3, 41), color: '#00FF88' }]}
              labels={Array.from({ length: 12 }, (_, i) => `W${i + 1}`)}
              height={200}
              yFormatter={v => `${v}%`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="DUE BY DOMAIN" code="THIS WEEK">
            <Donut
              data={[
                { name: 'HVAC', value: 14 },
                { name: 'ELEC', value: 7 },
                { name: 'PLUMB', value: 5 },
                { name: 'FIRE', value: 4 },
                { name: 'LIFT', value: 4 },
              ]}
              centerLabel="DUE"
              centerValue="34"
              height={200}
            />
          </ChartCard>
          <ChartCard title="LEAD-TIME DIST." code="DAYS · 30D">
            <Histogram
              bins={[
                { label: '<1d', count: 6 },
                { label: '1–2', count: 12 },
                { label: '2–3', count: 9 },
                { label: '3–5', count: 4 },
                { label: '>5', count: 2 },
              ]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="COMPLETION CALENDAR" code="90D">
            <CalendarHeatmap data={mockCalendar(90, 47)} height={180} />
          </ChartCard>
        </>
      )}
    />
  );
}
