import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { RadarChart } from '@/components/charts/RadarChart';
import { Histogram } from '@/components/charts/Histogram';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend } from '@/design-system/data';

export default function OperationsElectrical() {
  const { kpis, buildings } = usePortfolioData();
  const hours = Array.from({ length: 24 }, (_, h) => `${h}h`);
  const loadCurve = mockTrend(24, kpis.energyKW / 1000, 1.2, 17);

  return (
    <TopicScaffold
      title="ELECTRICAL"
      code="MSB / SUB-DIST / DG / UPS"
      kpis={[
        { label: 'Live Load',       value: (kpis.energyKW / 1000).toFixed(1), unit: 'MW', delta: `${kpis.energyKW.toLocaleString()} kW`, deltaKind: 'neutral' },
        { label: 'Active Panels',   value: '14',                                  delta: 'All MSBs online',            deltaKind: 'good' },
        { label: 'DG Standby',      value: '6 / 6',                               delta: 'Auto-test passed 14:00',     deltaKind: 'good' },
        { label: 'Power Factor',    value: '0.96',                                delta: 'Above utility threshold',    deltaKind: 'good' },
      ]}
      breakdownTitle="LOAD BY DISTRIBUTION TIER"
      breakdown={[
        { label: 'MAIN DISTRIBUTION', pct: 42, color: 'cyan'  },
        { label: 'SUB-DISTRIBUTION',  pct: 31, color: 'cyan'  },
        { label: 'LIGHTING PANELS',   pct: 14, color: 'green' },
        { label: 'EMERGENCY / UPS',   pct: 8,  color: 'amber' },
        { label: 'EV CHARGING',       pct: 5,  color: 'green' },
      ]}
      charts={(
        <>
          <ChartCard title="LOAD CURVE" code="MW · 24H">
            <TrendLine
              series={[{ name: 'MW', data: loadCurve, color: '#00D4FF' }]}
              labels={hours}
              height={200}
              yFormatter={v => `${v}MW`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="POWER FACTOR" code="LIVE · TARGET 0.95">
            <GaugeChart
              value={96}
              max={100}
              label="PF × 100"
              unit=""
              thresholds={[[0.6, '#FF4500'], [0.85, '#FF8C00'], [0.96, '#00D4FF'], [1, '#00FF88']]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="PANEL UTILIZATION" code="TOP-N MSB %">
            <RankedBar
              items={buildings.slice(0, 8).map((b, i) => ({
                label: b.code,
                value: 55 + ((i * 7) % 35),
                color: i % 4 === 0 ? '#FF8C00' : '#00D4FF',
              }))}
              unit="%"
              height={220}
            />
          </ChartCard>
          <ChartCard title="HARMONIC PROFILE" code="THD %">
            <RadarChart
              indicators={[
                { name: 'H3', max: 8 },
                { name: 'H5', max: 8 },
                { name: 'H7', max: 8 },
                { name: 'H9', max: 8 },
                { name: 'H11', max: 8 },
              ]}
              series={[
                { name: 'Measured', value: [3.2, 4.1, 2.8, 1.6, 1.1] },
                { name: 'Limit', value: [5, 6, 5, 3, 3], color: '#FF4500' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="PEAK DEMAND DIST." code="HOURLY · 30D">
            <Histogram
              bins={[
                { label: '<60%', count: 4 },
                { label: '60–70', count: 9 },
                { label: '70–80', count: 11 },
                { label: '80–90', count: 5 },
                { label: '>90', count: 1 },
              ]}
              height={200}
              color="#9B30FF"
            />
          </ChartCard>
        </>
      )}
    />
  );
}
