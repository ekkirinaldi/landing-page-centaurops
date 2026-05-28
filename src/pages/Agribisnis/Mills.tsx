import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { RankedBar } from '@/components/charts/RankedBar';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { usePlantationData } from '@/hooks/usePlantationData';
import {
  COMMODITY_LABEL,
  millCapacityByCommodity,
  millsRankedByCapacity,
} from '@/design-system/agriculture';
import { mockTrend } from '@/design-system/data';

const num = (n: number) => n.toLocaleString();

export default function AgribisnisMills() {
  const { plantations } = usePlantationData();
  const mills = plantations.filter(p => p.hasMill);
  const totalTph = mills.reduce((s, p) => s + (p.millCapacityTph ?? 0), 0);
  const totalCpo = mills.reduce((s, p) => s + (p.base.cpoOutputTpd ?? 0), 0);
  const liveThroughput = mills.reduce((s, p) => s + p.live.throughput, 0);
  const utilization = totalTph > 0 ? Math.round((liveThroughput / totalTph) * 100) : 0;

  const palmMills = mills.filter(p => p.commodity === 'PALM');
  const sugarMills = mills.filter(p => p.commodity === 'SUGAR');
  const teaMills = mills.filter(p => p.commodity === 'TEA');
  const capacityByCommodity = millCapacityByCommodity(mills);

  return (
    <TopicScaffold
      title="MILLS & PROCESSING"
      code="CPO · SUGAR · TEA"
      kpis={[
        { label: 'Active Mills',         value: String(mills.length),         delta: 'Across portfolio', deltaKind: 'neutral' },
        { label: 'Installed Capacity',   value: num(totalTph),  unit: 'tph',  delta: `${num(liveThroughput)} tph live`, deltaKind: 'neutral' },
        { label: 'Utilization',          value: String(utilization), unit: '%', delta: utilization < 70 ? 'Slack capacity' : 'Near peak', deltaKind: utilization < 70 ? 'neutral' : 'good' },
        { label: 'CPO Output',           value: num(totalCpo),  unit: 't/day', delta: 'Palm oil refineries', deltaKind: 'good' },
      ]}
      breakdownTitle="MILLS BY COMMODITY"
      breakdown={[
        { label: COMMODITY_LABEL.PALM.toUpperCase(),  pct: Math.round((palmMills.length  / Math.max(1, mills.length)) * 100), color: 'green' },
        { label: COMMODITY_LABEL.SUGAR.toUpperCase(), pct: Math.round((sugarMills.length / Math.max(1, mills.length)) * 100), color: 'amber' },
        { label: COMMODITY_LABEL.TEA.toUpperCase(),   pct: Math.round((teaMills.length   / Math.max(1, mills.length)) * 100), color: 'cyan'  },
      ]}
      charts={(
        <>
          <ChartCard title="MILL CAPACITY BY SITE" code="tph · INSTALLED">
            <RankedBar
              items={millsRankedByCapacity(mills)}
              height={220}
              unit=" tph"
              maxItems={12}
            />
          </ChartCard>
          <ChartCard title="PORTFOLIO UTILIZATION" code="LIVE / INSTALLED">
            <GaugeChart
              value={utilization}
              max={100}
              label="UTILIZATION"
              unit="%"
              height={220}
            />
          </ChartCard>
          <ChartCard title="THROUGHPUT TREND" code="tph · 12W">
            <TrendLine
              series={[{ name: 'Throughput', data: mockTrend(12, liveThroughput, 8, 201), color: '#FFD166' }]}
              labels={Array.from({ length: 12 }, (_, i) => `W${i + 1}`)}
              height={200}
              yFormatter={v => `${v} tph`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="CAPACITY BY COMMODITY" code="tph · TOTAL">
            <Donut
              data={capacityByCommodity}
              centerLabel="TOTAL"
              centerValue={String(totalTph)}
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
