import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Heatmap } from '@/components/charts/Heatmap';
import { Donut } from '@/components/charts/Donut';
import { RankedBar } from '@/components/charts/RankedBar';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend, mockHeatmap } from '@/design-system/data';

export default function PortfolioFloors() {
  const { buildings } = usePortfolioData();
  const totalFloors = buildings.reduce((s, b) => s + b.floors, 0);
  const flaggedFloors = buildings.reduce((s, b) => s + (b.floorAlerts?.length ?? 0), 0);

  return (
    <TopicScaffold
      title="FLOORS & SPACES"
      code="PER-BUILDING STACK + SPACE INVENTORY"
      kpis={[
        { label: 'Total Floors',  value: String(totalFloors),  delta: `${buildings.length} buildings`, deltaKind: 'neutral' },
        { label: 'Flagged',       value: String(flaggedFloors), delta: 'Floor-level alerts',          deltaKind: flaggedFloors > 0 ? 'bad' : 'good' },
        { label: 'Avg. Occupancy', value: '87', unit: '%',     delta: 'Workspace utilization',       deltaKind: 'neutral' },
        { label: 'Common Areas',  value: '46',                 delta: 'Lobbies + amenity floors',    deltaKind: 'neutral' },
      ]}
      breakdownTitle="FLOOR TYPES"
      breakdown={[
        { label: 'TENANT OFFICE',     pct: 62, color: 'cyan'  },
        { label: 'RETAIL / F&B',      pct: 14, color: 'cyan'  },
        { label: 'AMENITY / COMMON',  pct: 10, color: 'green' },
        { label: 'PLANT / MECHANICAL',pct: 9,  color: 'amber' },
        { label: 'PARKING',           pct: 5,  color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="OCCUPANCY TREND" code="AVG % · 7D">
            <TrendLine
              series={[{ name: 'Occupancy', data: mockTrend(14, 87, 5, 231), color: '#00D4FF' }]}
              labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
              height={200}
              yFormatter={v => `${v}%`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="FLOOR × HOUR OCC." code="HEATMAP">
            <Heatmap
              matrix={mockHeatmap(8, 24, 232)}
              xLabels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              yLabels={['L1','L2','L3','L4','L5','L6','L7','L8']}
              height={220}
              valueLabel="%"
            />
          </ChartCard>
          <ChartCard title="FLOOR TYPE MIX" code="PORTFOLIO">
            <Donut
              data={[
                { name: 'OFFICE', value: 62 },
                { name: 'RETAIL', value: 14 },
                { name: 'AMENITY', value: 10 },
                { name: 'PLANT', value: 9 },
                { name: 'PARKING', value: 5 },
              ]}
              centerLabel="FLOORS"
              centerValue={String(totalFloors)}
              height={200}
            />
          </ChartCard>
          <ChartCard title="FLOOR ALERTS" code="BY BUILDING">
            <RankedBar
              items={buildings.slice(0, 6).map((b, i) => ({
                label: b.code,
                value: (b.floorAlerts?.length ?? 0) + ((i * 3) % 5),
                color: ((b.floorAlerts?.length ?? 0) + ((i * 3) % 5)) > 3 ? '#FF8C00' : '#00D4FF',
              }))}
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
