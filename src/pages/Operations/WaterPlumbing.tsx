import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { Donut } from '@/components/charts/Donut';
import { Sankey } from '@/components/charts/Sankey';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend } from '@/design-system/data';

export default function OperationsWater() {
  const { kpis } = usePortfolioData();
  const hours = Array.from({ length: 24 }, (_, h) => `${h}h`);
  const flowCurve = mockTrend(24, kpis.water / 10, kpis.water / 60, 29);
  const towerCurve = mockTrend(24, 110, 12, 31);

  return (
    <TopicScaffold
      title="WATER & PLUMBING"
      code="DOMESTIC / COOLING TOWER / TREATMENT"
      kpis={[
        { label: 'Total Flow',      value: kpis.water.toLocaleString(), unit: 'kL/h', delta: 'Portfolio-wide',           deltaKind: 'neutral' },
        { label: 'Cooling Tower',   value: '4',                                       delta: 'All units in operation',   deltaKind: 'good' },
        { label: 'Recycled Water',  value: '18', unit: '%',                           delta: 'Greywater + rainwater',    deltaKind: 'good' },
        { label: 'Leak Alarms',     value: '0',                                       delta: 'Last 24h',                 deltaKind: 'good' },
      ]}
      breakdownTitle="CONSUMPTION BY USE"
      breakdown={[
        { label: 'COOLING TOWER MAKE-UP', pct: 38, color: 'cyan'  },
        { label: 'DOMESTIC SUPPLY',       pct: 32, color: 'cyan'  },
        { label: 'LANDSCAPING / IRRIG.',  pct: 14, color: 'green' },
        { label: 'FIRE / EMERGENCY',      pct: 9,  color: 'amber' },
        { label: 'OTHERS',                pct: 7,  color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="FLOW RATE" code="kL/h · 24H">
            <TrendLine
              series={[{ name: 'Flow', data: flowCurve, color: '#00D4FF' }]}
              labels={hours}
              height={200}
              yFormatter={v => `${Math.round(v)}`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="RECYCLED WATER" code="GREY + RAIN">
            <GaugeChart value={18} max={40} label="RECYCLED %" unit="%" height={200} />
          </ChartCard>
          <ChartCard title="USE DISTRIBUTION" code="L24H BLEND">
            <Donut
              data={[
                { name: 'COOLING TOWER', value: 38 },
                { name: 'DOMESTIC', value: 32 },
                { name: 'IRRIGATION', value: 14 },
                { name: 'FIRE/EMERG', value: 9 },
                { name: 'OTHERS', value: 7 },
              ]}
              centerLabel="TOTAL"
              centerValue="100%"
              height={200}
            />
          </ChartCard>
          <ChartCard title="WATER FLOW MAP" code="SOURCE → USE">
            <Sankey
              nodes={[
                { name: 'PDAM' }, { name: 'RECYCLE' }, { name: 'RAINWATER' },
                { name: 'DOMESTIC' }, { name: 'COOLING' }, { name: 'IRRIGATION' }, { name: 'FIRE' },
              ]}
              links={[
                { source: 'PDAM', target: 'DOMESTIC', value: 32 },
                { source: 'PDAM', target: 'COOLING', value: 30 },
                { source: 'RECYCLE', target: 'COOLING', value: 8 },
                { source: 'RECYCLE', target: 'IRRIGATION', value: 6 },
                { source: 'RAINWATER', target: 'IRRIGATION', value: 8 },
                { source: 'PDAM', target: 'FIRE', value: 9 },
              ]}
              height={240}
            />
          </ChartCard>
          <ChartCard title="COOLING TOWER" code="MAKE-UP · 24H">
            <TrendLine
              series={[{ name: 'kL/h', data: towerCurve, color: '#9B30FF' }]}
              labels={hours}
              height={200}
              showLegend={false}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
