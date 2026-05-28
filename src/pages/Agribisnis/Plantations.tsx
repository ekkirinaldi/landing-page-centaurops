import { useState } from 'react';
import { PlantationCard } from './PlantationCard';
import { Rail } from '@/components/ui/Rail';
import { KPI } from '@/components/ui/KPI';
import { usePlantationData } from '@/hooks/usePlantationData';
import type { Commodity } from '@/types/plantation';
import type { ProjectedPlantation } from '@/types/plantation';

type FilterType = 'ALL' | Commodity;
type SortKey = 'name' | 'hectares' | 'alerts' | 'esg';

const FILTERS: FilterType[] = ['ALL', 'PALM', 'SUGAR', 'TEA', 'LIVESTOCK', 'HQ'];

const num = (n: number) => n.toLocaleString();

export default function AgribisnisPlantations() {
  const { plantations, kpis } = usePlantationData();
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [sort, setSort] = useState<SortKey>('hectares');

  const filtered = plantations
    .filter(p => filter === 'ALL' || p.commodity === filter)
    .sort((a: ProjectedPlantation, b: ProjectedPlantation) => {
      if (sort === 'name')     return a.name.localeCompare(b.name);
      if (sort === 'hectares') return b.base.hectares - a.base.hectares;
      if (sort === 'esg')      return b.base.esgScore - a.base.esgScore;
      return b.live.alerts - a.live.alerts;
    });

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <span style={{
          fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 600,
          color: 'var(--co-text-primary)',
        }}>
          PLANTATIONS
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
          color: 'var(--co-text-muted)', marginLeft: 4,
        }}>
          // {plantations.length} SITES · ARTHA GRAHA AGRIBISNIS
        </span>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? 'rgba(0,212,255,0.12)' : 'transparent',
                border: `1px solid ${filter === f ? 'var(--co-border-active)' : 'var(--co-border-subtle)'}`,
                borderRadius: 'var(--radius-sm)',
                color: filter === f ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
                letterSpacing: 'var(--tracking-wide)',
                padding: '4px 10px', cursor: 'pointer',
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
              fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
              padding: '4px 8px', cursor: 'pointer', outline: 'none',
            }}
          >
            <option value="hectares">SORT: AREA</option>
            <option value="esg">SORT: ESG</option>
            <option value="alerts">SORT: ALERTS</option>
            <option value="name">SORT: NAME</option>
          </select>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 8, marginBottom: 12,
      }}>
        <KPI label="Total Area"     value={num(Math.round(kpis.totalHa / 1000))} unit="kHa" delta={`${kpis.sites} sites`} deltaKind="neutral" />
        <KPI label="Mills Active"   value={String(kpis.mills)}                   delta="Processing units"     deltaKind="good" />
        <KPI label="CPO Output"     value={num(kpis.cpoTpd)}                     unit="t/day" delta="Estimated daily" deltaKind="neutral" />
        <KPI label="Avg ESG"        value={String(kpis.avgEsg)}                  delta="ISPO/RSPO proxy"      deltaKind={kpis.avgEsg >= 75 ? 'good' : 'neutral'} />
        <KPI label="Workers"        value={num(kpis.totalWorkers)}               delta="Across portfolio"      deltaKind="neutral" />
        <KPI label="Open Alerts"    value={String(kpis.totalAlerts)}             delta={kpis.totalAlerts > 5 ? 'Review needed' : 'Nominal'} deltaKind={kpis.totalAlerts > 5 ? 'bad' : 'good'} />
      </div>

      <Rail label={`${filtered.length} SITES`} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 10, marginTop: 8,
      }}>
        {filtered.map(p => <PlantationCard key={p.id} plantation={p} />)}
      </div>
    </div>
  );
}
