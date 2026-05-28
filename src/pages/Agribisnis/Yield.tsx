import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { RankedBar } from '@/components/charts/RankedBar';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { StackedArea } from '@/components/charts/StackedArea';
import { usePlantationData } from '@/hooks/usePlantationData';
import {
  COMMODITY_COLOR,
  COMMODITY_LABEL,
  harvestMixByCommodity,
  yieldRankedByEstate,
} from '@/design-system/agriculture';
import { mockMultiSeries, mockTrend } from '@/design-system/data';
import type { Commodity } from '@/types/plantation';

const num = (n: number) => n.toLocaleString();

export default function AgribisnisYield() {
  const { plantations, kpis } = usePlantationData();

  const byCommodity = (c: Commodity) =>
    plantations.filter(p => p.commodity === c).reduce((s, p) => s + p.base.hectares, 0);

  const palmHa  = byCommodity('PALM');
  const sugarHa = byCommodity('SUGAR');
  const teaHa   = byCommodity('TEA');
  const lvstkHa = byCommodity('LIVESTOCK');
  const totalCropHa = palmHa + sugarHa + teaHa + lvstkHa;
  const harvestMix = harvestMixByCommodity(plantations);
  const harvestTotal = harvestMix.reduce((s, d) => s + d.value, 0);
  const seasonalBase = Math.max(1, Math.round(kpis.totalThroughput / 12));
  const seasonalSeries = mockMultiSeries(3, 12, seasonalBase, 6, 203);

  return (
    <TopicScaffold
      title="PRODUCTION & YIELD"
      code="FFB · CPO · CANE · LEAF"
      kpis={[
        { label: 'Planted Area',  value: num(Math.round(totalCropHa / 1000)), unit: 'kHa', delta: `${kpis.sites - 1} estates`, deltaKind: 'neutral' },
        { label: 'Live Throughput', value: num(kpis.totalThroughput),         unit: 'tph', delta: 'All mills', deltaKind: 'neutral' },
        { label: 'CPO Daily',     value: num(kpis.cpoTpd),                    unit: 't',   delta: 'Palm portfolio', deltaKind: 'good' },
        { label: 'Workforce',     value: num(kpis.totalWorkers),              delta: 'On-site labor', deltaKind: 'neutral' },
      ]}
      breakdownTitle="AREA SHARE BY COMMODITY"
      breakdown={[
        { label: COMMODITY_LABEL.PALM.toUpperCase(),      pct: Math.round((palmHa  / Math.max(1, totalCropHa)) * 100), color: 'green' },
        { label: COMMODITY_LABEL.SUGAR.toUpperCase(),     pct: Math.round((sugarHa / Math.max(1, totalCropHa)) * 100), color: 'amber' },
        { label: COMMODITY_LABEL.TEA.toUpperCase(),       pct: Math.round((teaHa   / Math.max(1, totalCropHa)) * 100), color: 'cyan'  },
        { label: COMMODITY_LABEL.LIVESTOCK.toUpperCase(), pct: Math.round((lvstkHa / Math.max(1, totalCropHa)) * 100), color: 'red'   },
      ]}
      charts={(
        <>
          <ChartCard title="YIELD BY ESTATE" code="t/ha/day · LIVE">
            <RankedBar
              items={yieldRankedByEstate(plantations)}
              height={220}
              valueFormatter={v => `${v} t/ha`}
              maxItems={12}
            />
          </ChartCard>
          <ChartCard title="CPO OUTPUT TREND" code="t/day · 30D">
            <TrendLine
              series={[{ name: 'CPO', data: mockTrend(30, kpis.cpoTpd, 40, 202), color: '#4ADE80' }]}
              labels={Array.from({ length: 30 }, (_, i) => `D-${29 - i}`)}
              height={200}
              yFormatter={v => `${v}t`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="HARVEST MIX" code="tph · LIVE">
            <Donut
              data={harvestMix}
              centerLabel="TOTAL"
              centerValue={num(harvestTotal)}
              height={200}
            />
          </ChartCard>
          <ChartCard title="SEASONAL HARVEST" code="tph · 12M">
            <StackedArea
              series={[
                { name: 'PALM',  data: seasonalSeries[0], color: COMMODITY_COLOR.PALM },
                { name: 'SUGAR', data: seasonalSeries[1], color: COMMODITY_COLOR.SUGAR },
                { name: 'TEA',   data: seasonalSeries[2], color: COMMODITY_COLOR.TEA },
              ]}
              labels={['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']}
              height={200}
              yFormatter={v => `${v} tph`}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
