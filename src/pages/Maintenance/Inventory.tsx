import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { RankedBar } from '@/components/charts/RankedBar';
import { mockTrend } from '@/design-system/data';

export default function MaintenanceInventory() {
  return (
    <TopicScaffold
      title="INVENTORY & SPARES"
      code="STOREROOM / CONSUMABLES / CRITICAL SPARES"
      kpis={[
        { label: 'SKUs Tracked',     value: '1,284',           delta: 'Across 4 storerooms',  deltaKind: 'neutral' },
        { label: 'Low-Stock Items',  value: '4',               delta: 'Below reorder point',  deltaKind: 'bad' },
        { label: 'Stock Value',      value: '420', unit: 'M IDR', delta: 'Current carry',     deltaKind: 'neutral' },
        { label: 'Turnover',         value: '4.2', unit: 'x/yr', delta: 'Last 12 months',     deltaKind: 'good' },
      ]}
      breakdownTitle="STOCK BY CATEGORY"
      breakdown={[
        { label: 'HVAC SPARES',           pct: 36, color: 'cyan'  },
        { label: 'ELECTRICAL COMPONENTS', pct: 24, color: 'cyan'  },
        { label: 'PLUMBING / SANITARY',   pct: 16, color: 'green' },
        { label: 'CONSUMABLES',           pct: 14, color: 'amber' },
        { label: 'FILTERS / MEDIA',       pct: 10, color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="STOCK VALUE" code="M IDR · 12M">
            <TrendLine
              series={[{ name: 'Value', data: mockTrend(12, 410, 18, 51), color: '#00D4FF' }]}
              labels={['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']}
              height={200}
              yFormatter={v => `${v}M`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="CATEGORY MIX" code="VALUE SPLIT">
            <Donut
              data={[
                { name: 'HVAC', value: 36 },
                { name: 'ELEC', value: 24 },
                { name: 'PLUMB', value: 16 },
                { name: 'CONSUM', value: 14 },
                { name: 'FILTER', value: 10 },
              ]}
              centerLabel="SKUs"
              centerValue="1.28k"
              height={200}
            />
          </ChartCard>
          <ChartCard title="LOW-STOCK PRESSURE" code="REORDER %">
            <GaugeChart value={28} max={100} label="LOW-STOCK %" unit="%" height={200} />
          </ChartCard>
          <ChartCard title="TURNOVER" code="VELOCITY × VALUE">
            <ScatterPlot
              points={[
                { x: 1.2, y: 24, size: 12, label: 'HVAC filters' },
                { x: 4.8, y: 52, size: 16, label: 'Belts' },
                { x: 2.4, y: 88, size: 18, label: 'Pumps' },
                { x: 6.1, y: 18, size: 9, label: 'Lamps' },
                { x: 3.2, y: 42, size: 12, label: 'Valves' },
                { x: 5.2, y: 64, size: 14, label: 'Sensors' },
              ]}
              xLabel="turns/yr"
              yLabel="M IDR"
              height={220}
            />
          </ChartCard>
          <ChartCard title="ABC RANKING" code="VALUE WEIGHT">
            <RankedBar
              items={[
                { label: 'A: CRITICAL SPARES', value: 62, color: '#FF8C00' },
                { label: 'B: STANDARD', value: 28, color: '#00D4FF' },
                { label: 'C: CONSUMABLES', value: 10, color: '#00FF88' },
              ]}
              unit="%"
              height={180}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
