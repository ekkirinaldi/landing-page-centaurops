import { useState } from 'react';
import { BuildingCard } from './BuildingCard';
import { Rail } from '@/components/ui/Rail';
import { usePortfolioData } from '@/hooks/usePortfolioData';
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
