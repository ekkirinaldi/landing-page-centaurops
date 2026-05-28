import { useState } from 'react';
import { BuildingCard } from './BuildingCard';
import { Rail } from '@/components/ui/Rail';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { EnergyByBuilding } from '@/components/charts/EnergyByBuilding';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend } from '@/design-system/data';
import type { ProjectedBuilding } from '@/types/building';

type FilterType = 'ALL' | 'OFFICE' | 'RETAIL' | 'HOTEL';
type SortKey = 'name' | 'energy' | 'alerts';

export default function Portfolio() {
  const { buildings } = usePortfolioData();
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [sort, setSort] = useState<SortKey>('energy');

  const filtered = buildings
    .filter(b => filter === 'ALL' || b.type === filter)
    .sort((a: ProjectedBuilding, b: ProjectedBuilding) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'energy') return b.live.energy - a.live.energy;
      return b.live.alerts - a.live.alerts;
    });

  return (
    <div style={{ padding: 16 }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--co-text-primary)' }}>
          PORTFOLIO
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', marginLeft: 4 }}>
          // {buildings.length} PROPERTIES
        </span>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {(['ALL', 'OFFICE', 'RETAIL', 'HOTEL'] as FilterType[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'rgba(0,212,255,0.12)' : 'transparent',
                border: `1px solid ${filter === f ? 'var(--co-border-active)' : 'var(--co-border-subtle)'}`,
                borderRadius: 'var(--radius-sm)',
                color: filter === f ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                letterSpacing: 'var(--tracking-wide)',
                padding: '4px 10px',
                cursor: 'pointer',
                transition: 'all 150ms',
              }}
            >
              {f}
            </button>
          ))}

          <select
            value={sort}
            onChange={e => setSort(e.target.value as SortKey)}
            style={{
              background: 'var(--co-bg-elevated)',
              border: '1px solid var(--co-border-subtle)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--co-text-secondary)',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              padding: '4px 8px',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            <option value="energy">SORT: ENERGY</option>
            <option value="alerts">SORT: ALERTS</option>
            <option value="name">SORT: NAME</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 12, marginBottom: 12 }}>
        <ChartCard title="ENERGY BY BUILDING" code="LIVE kWh">
          <EnergyByBuilding buildings={buildings} height={200} />
        </ChartCard>
        <ChartCard title="OCCUPANCY MIX" code="CURRENT">
          <Donut
            data={buildings.slice(0, 5).map((b, i) => ({
              name: b.code,
              value: 60 + ((i * 17) % 35),
            }))}
            centerLabel="AVG OCC"
            centerValue="78%"
            height={200}
          />
        </ChartCard>
        <ChartCard title="ALERT TREND" code="7D">
          <TrendLine
            series={[{ name: 'Alerts', data: mockTrend(14, 4, 3, 221), color: '#FF8C00' }]}
            labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
            height={200}
            showLegend={false}
          />
        </ChartCard>
        <ChartCard title="AGE vs ENERGY" code="SCATTER">
          <ScatterPlot
            points={buildings.map((b, i) => ({
              x: 2005 + ((i * 7) % 18),
              y: 120 + ((i * 31) % 80),
              label: b.code,
            }))}
            xLabel="Year Built"
            yLabel="kWh/m²/yr"
            height={200}
          />
        </ChartCard>
      </div>

      <Rail label={`${filtered.length} BUILDINGS`} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 10,
        marginTop: 8,
      }}>
        {filtered.map(b => <BuildingCard key={b.id} building={b} />)}
      </div>
    </div>
  );
}
