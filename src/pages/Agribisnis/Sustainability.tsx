import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { RankedBar } from '@/components/charts/RankedBar';
import { RadarChart } from '@/components/charts/RadarChart';
import { TrendLine } from '@/components/charts/TrendLine';
import { WaterfallChart } from '@/components/charts/WaterfallChart';
import { usePlantationData } from '@/hooks/usePlantationData';
import { esgRankedBySite } from '@/design-system/agriculture';
import { mockTrend } from '@/design-system/data';

export default function AgribisnisSustainability() {
  const { plantations, kpis } = usePlantationData();

  const excellent = plantations.filter(p => p.base.esgScore >= 85).length;
  const proficient = plantations.filter(p => p.base.esgScore >= 75 && p.base.esgScore < 85).length;
  const developing = plantations.filter(p => p.base.esgScore < 75).length;
  const total = plantations.length;
  const avg = kpis.avgEsg;

  return (
    <TopicScaffold
      title="ESG & SUSTAINABILITY"
      code="ISPO · RSPO · SCS"
      kpis={[
        { label: 'Avg ESG Score', value: String(kpis.avgEsg),           delta: kpis.avgEsg >= 75 ? 'Above target' : 'Below target', deltaKind: kpis.avgEsg >= 75 ? 'good' : 'bad' },
        { label: 'RSPO Eligible', value: String(excellent + proficient), delta: `${total} sites total`, deltaKind: 'neutral' },
        { label: 'NDPE Coverage', value: '94', unit: '%',                delta: 'Concession audited',  deltaKind: 'good' },
        { label: 'CO₂ Intensity', value: '1.42', unit: 'tCO₂/ha',        delta: 'FY26 baseline',       deltaKind: 'neutral' },
      ]}
      breakdownTitle="ESG TIER DISTRIBUTION"
      breakdown={[
        { label: 'EXCELLENT (≥85)',  pct: Math.round((excellent  / Math.max(1, total)) * 100), color: 'green' },
        { label: 'PROFICIENT (75–84)', pct: Math.round((proficient / Math.max(1, total)) * 100), color: 'cyan'  },
        { label: 'DEVELOPING (<75)', pct: Math.round((developing / Math.max(1, total)) * 100), color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="ESG SCORE BY SITE" code="0–100 · PORTFOLIO">
            <RankedBar
              items={esgRankedBySite(plantations)}
              height={220}
              unit=""
              maxItems={12}
            />
          </ChartCard>
          <ChartCard title="CERTIFICATION PILLARS" code="ISPO · RSPO · NDPE">
            <RadarChart
              indicators={[
                { name: 'ISPO', max: 100 },
                { name: 'RSPO', max: 100 },
                { name: 'NDPE', max: 100 },
                { name: 'WATER', max: 100 },
                { name: 'SOCIAL', max: 100 },
              ]}
              series={[
                { name: 'Current', value: [avg - 2, avg + 1, avg + 4, avg - 5, avg - 3] },
                { name: 'Target', value: [90, 88, 92, 85, 87], color: '#FF8C00' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="ESG TREND" code="AVG SCORE · 12M">
            <TrendLine
              series={[{ name: 'Avg ESG', data: mockTrend(12, avg, 2, 204), color: '#22D3EE' }]}
              labels={['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']}
              height={200}
              yFormatter={v => String(v)}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="CARBON REDUCTION" code="tCO₂/ha · DELTA">
            <WaterfallChart
              segments={[
                { label: 'BASELINE',  delta: 142 },
                { label: 'REFOREST',  delta: -18 },
                { label: 'MILL EFF',  delta: -12 },
                { label: 'METHANE',   delta: -8 },
                { label: 'GROWTH',    delta: +6 },
              ]}
              unit=""
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
