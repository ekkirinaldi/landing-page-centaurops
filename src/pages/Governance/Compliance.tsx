import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { RadarChart } from '@/components/charts/RadarChart';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { CalendarHeatmap } from '@/components/charts/CalendarHeatmap';
import { mockTrend, mockCalendar } from '@/design-system/data';

export default function GovernanceCompliance() {
  return (
    <TopicScaffold
      title="COMPLIANCE & AUDIT"
      code="CERTIFICATIONS / FINDINGS / AUDIT TRAIL"
      kpis={[
        { label: 'Cert. Current', value: '98', unit: '%', delta: 'All major frameworks', deltaKind: 'good' },
        { label: 'Open Findings', value: '3',             delta: 'Audit cycle FY26',     deltaKind: 'neutral' },
        { label: 'Next Audit',    value: '38', unit: 'd', delta: 'ISO 41001 surveillance', deltaKind: 'neutral' },
        { label: 'Policies',      value: '24',            delta: '2 in review',           deltaKind: 'neutral' },
      ]}
      breakdownTitle="CERTIFICATIONS COVERAGE"
      breakdown={[
        { label: 'BOMA 360',     pct: 100, color: 'green' },
        { label: 'LEED PLATINUM', pct: 82, color: 'green' },
        { label: 'ISO 41001',    pct: 95, color: 'green' },
        { label: 'ISO 50001',    pct: 78, color: 'cyan'  },
        { label: 'WELL CERT.',   pct: 64, color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="FINDINGS TREND" code="OPEN · 30D">
            <TrendLine
              series={[{ name: 'Findings', data: mockTrend(30, 4, 2, 181), color: '#FF8C00' }]}
              labels={Array.from({ length: 30 }, (_, i) => `D-${29 - i}`)}
              height={200}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="CERT COVERAGE" code="FRAMEWORK RADAR">
            <RadarChart
              indicators={[
                { name: 'BOMA', max: 100 },
                { name: 'LEED', max: 100 },
                { name: 'ISO 41001', max: 100 },
                { name: 'ISO 50001', max: 100 },
                { name: 'WELL', max: 100 },
              ]}
              series={[
                { name: 'Current', value: [100, 82, 95, 78, 64] },
                { name: 'Target', value: [100, 90, 100, 85, 80], color: '#FF8C00' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="POLICY COMPLIANCE" code="OVERALL %">
            <GaugeChart
              value={98}
              max={100}
              label="COMPLIANT"
              unit="%"
              thresholds={[[0.8, '#FF8C00'], [0.95, '#00D4FF'], [1, '#00FF88']]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="AUDIT CALENDAR" code="EVENTS · 90D">
            <CalendarHeatmap
              data={mockCalendar(90, 182)}
              height={160}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
