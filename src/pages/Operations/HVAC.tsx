import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { Heatmap } from '@/components/charts/Heatmap';
import { RadarChart } from '@/components/charts/RadarChart';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend, mockHeatmap } from '@/design-system/data';

export default function OperationsHVAC() {
  const { buildings } = usePortfolioData();
  const hvacAlerts = buildings.reduce((s, b) => s + (b.floorAlerts?.filter(a => a.kind === 'hvac').length ?? 0), 0);
  const chillerLoad = Math.round((buildings.reduce((s, b) => s + b.live.energy, 0) * 0.52) / 1000);
  const hours = Array.from({ length: 24 }, (_, h) => `${h}h`);
  const chillerCurve = mockTrend(24, chillerLoad, 1.5, 41);
  const iaqMatrix = mockHeatmap(7, 24, 53);

  return (
    <TopicScaffold
      title="HVAC & MECHANICAL"
      code="CHILLERS / AHU / FCU / VENTILATION"
      kpis={[
        { label: 'Chiller Load',  value: String(chillerLoad), unit: 'MW',  delta: '52% of total demand',     deltaKind: 'neutral' },
        { label: 'AHU Online',    value: '38 / 42',                          delta: '4 in maintenance',       deltaKind: 'neutral' },
        { label: 'HVAC Alerts',   value: String(hvacAlerts),                 delta: hvacAlerts > 0 ? 'Review required' : 'Nominal', deltaKind: hvacAlerts > 0 ? 'bad' : 'good' },
        { label: 'IAQ Index',     value: '94', unit: '/ 100',                delta: 'Last 1h average',        deltaKind: 'good' },
      ]}
      breakdownTitle="LOAD BY EQUIPMENT GROUP"
      breakdown={[
        { label: 'CENTRAL CHILLERS', pct: 48, color: 'cyan'  },
        { label: 'AIR HANDLING',     pct: 28, color: 'cyan'  },
        { label: 'FAN-COIL UNITS',   pct: 14, color: 'green' },
        { label: 'EXHAUST / OAU',    pct: 7,  color: 'amber' },
        { label: 'OTHERS',           pct: 3,  color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="CHILLER LOAD" code="MW · 24H">
            <TrendLine
              series={[{ name: 'MW', data: chillerCurve, color: '#00D4FF' }]}
              labels={hours}
              height={200}
              yFormatter={v => `${v}MW`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="AHU STATUS" code="42 UNITS">
            <Donut
              data={[
                { name: 'ONLINE', value: 38 },
                { name: 'MAINT', value: 3 },
                { name: 'FAULT', value: 1 },
              ]}
              centerLabel="ONLINE"
              centerValue="38"
              height={200}
            />
          </ChartCard>
          <ChartCard title="IAQ HEATMAP" code="HOUR × DAY · CO₂ ppm">
            <Heatmap
              matrix={iaqMatrix}
              xLabels={hours}
              yLabels={['MON','TUE','WED','THU','FRI','SAT','SUN']}
              height={220}
              valueLabel="CO₂ idx"
            />
          </ChartCard>
          <ChartCard title="EQUIPMENT HEALTH" code="GROUP RADAR">
            <RadarChart
              indicators={[
                { name: 'CHILLERS', max: 100 },
                { name: 'AHU', max: 100 },
                { name: 'FCU', max: 100 },
                { name: 'EXHAUST', max: 100 },
                { name: 'COOLING TOWER', max: 100 },
              ]}
              series={[
                { name: 'Health', value: [88, 92, 81, 76, 84] },
                { name: 'Target', value: [95, 95, 90, 85, 90], color: '#FF8C00' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="HVAC ALERT TREND" code="EVENTS · 7D">
            <TrendLine
              series={[{ name: 'Events', data: mockTrend(7, 4, 2, 63), color: '#FF8C00' }]}
              labels={Array.from({ length: 7 }, (_, i) => `D-${6 - i}`)}
              height={180}
              showLegend={false}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
