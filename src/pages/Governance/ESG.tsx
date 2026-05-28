import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { RadarChart } from '@/components/charts/RadarChart';
import { StackedArea } from '@/components/charts/StackedArea';
import { WaterfallChart } from '@/components/charts/WaterfallChart';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend, mockMultiSeries } from '@/design-system/data';

export default function GovernanceESG() {
  const { kpis } = usePortfolioData();
  const dailyCO2 = (parseFloat(kpis.energyMWh) * 0.709).toFixed(1);

  return (
    <TopicScaffold
      title="ESG & SUSTAINABILITY"
      code="GRESB / LEED / NET-ZERO TRAJECTORY"
      kpis={[
        { label: 'ESG Score',     value: String(kpis.esg),                       delta: 'GRESB methodology',  deltaKind: 'good' },
        { label: 'CO₂ Today',     value: dailyCO2, unit: 'tCO₂',                 delta: 'Scope 2 estimate',   deltaKind: 'neutral' },
        { label: 'Energy Intensity', value: '152', unit: 'kWh/m²/yr',            delta: '−4% YoY',            deltaKind: 'good' },
        { label: 'Water Intensity',  value: '0.42', unit: 'kL/m²/yr',            delta: '−2% YoY',            deltaKind: 'good' },
      ]}
      breakdownTitle="ESG PILLAR SCORES"
      breakdown={[
        { label: 'ENERGY EFFICIENCY', pct: 82, color: 'green' },
        { label: 'WATER STEWARDSHIP', pct: 78, color: 'green' },
        { label: 'WASTE & MATERIALS', pct: 74, color: 'cyan'  },
        { label: 'SOCIAL & WELLBEING', pct: 80, color: 'green' },
        { label: 'GOVERNANCE & ETHICS', pct: 88, color: 'green' },
      ]}
      charts={(
        <>
          <ChartCard title="CARBON TREND" code="tCO₂ · 30D">
            <TrendLine
              series={[
                { name: 'Scope 2', data: mockTrend(30, 42, 5, 171), color: '#00D4FF' },
                { name: 'Scope 1', data: mockTrend(30, 14, 2, 172), color: '#00FF88' },
              ]}
              labels={Array.from({ length: 30 }, (_, i) => `D-${29 - i}`)}
              height={200}
              yFormatter={v => `${v}t`}
            />
          </ChartCard>
          <ChartCard title="ESG PILLARS" code="RADAR">
            <RadarChart
              indicators={[
                { name: 'ENERGY', max: 100 },
                { name: 'WATER', max: 100 },
                { name: 'WASTE', max: 100 },
                { name: 'SOCIAL', max: 100 },
                { name: 'GOVERNANCE', max: 100 },
              ]}
              series={[
                { name: 'Current', value: [82, 78, 74, 80, 88] },
                { name: 'Target', value: [90, 85, 80, 85, 92], color: '#FF8C00' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="NET-ZERO PATHWAY" code="tCO₂ · FORECAST">
            <TrendLine
              series={[
                { name: 'Actual', data: mockTrend(24, 55, 3, 173), color: '#FF8C00' },
                { name: 'Target', data: Array.from({ length: 24 }, (_, i) => Math.max(0, 55 - i * 2.2)), color: '#00FF88' },
              ]}
              labels={Array.from({ length: 24 }, (_, i) => `M${i + 1}`)}
              height={200}
              yFormatter={v => `${v}t`}
            />
          </ChartCard>
          <ChartCard title="EMISSIONS MIX" code="SCOPE · 12M">
            {(() => {
              const data = mockMultiSeries(3, 12, 20, 5, 174);
              return (
                <StackedArea
                  series={[
                    { name: 'SCOPE 1', data: data[0], color: '#00D4FF' },
                    { name: 'SCOPE 2', data: data[1], color: '#00FF88' },
                    { name: 'SCOPE 3', data: data[2], color: '#FF8C00' },
                  ]}
                  labels={['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']}
                  height={200}
                />
              );
            })()}
          </ChartCard>
          <ChartCard title="REDUCTION WATERFALL" code="tCO₂ DELTA">
            <WaterfallChart
              segments={[
                { label: 'BASELINE', delta: 620 },
                { label: 'SOLAR',    delta: -85 },
                { label: 'HVAC OPT', delta: -42 },
                { label: 'LIGHTING', delta: -28 },
                { label: 'GROWTH',   delta: +18 },
              ]}
              unit="t"
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
