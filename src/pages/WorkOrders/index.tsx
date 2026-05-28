import { useState } from 'react';
import { Rail } from '@/components/ui/Rail';
import { Sev } from '@/components/ui/Sev';
import { Badge } from '@/components/ui/Badge';
import { WorkOrderDetail } from './WorkOrderDetail';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { ChartCard } from '@/components/charts/ChartCard';
import { WorkOrderVelocity } from '@/components/charts/WorkOrderVelocity';
import { Donut } from '@/components/charts/Donut';
import { Histogram } from '@/components/charts/Histogram';
import { RankedBar } from '@/components/charts/RankedBar';
import { Sankey } from '@/components/charts/Sankey';
import { mockSankey } from '@/design-system/data';
import type { WorkOrder, WOPriority, WOStatus } from '@/types/workorder';
import type { AlertSev } from '@/types/alert';

const PRI_KIND: Record<WOPriority, AlertSev> = { P1: 'alert', P2: 'warn', P3: 'info' };
const STAT_KIND: Record<WOStatus, AlertSev> = {
  IN_PROGRESS: 'wait',
  DISPATCHED:  'ok',
  OVERDUE:     'alert',
  SCHEDULED:   'info',
  CLOSED:      'ok',
  PENDING:     'wait',
};

export default function WorkOrders() {
  const { workOrders } = usePortfolioData();
  const [selected, setSelected] = useState<WorkOrder | null>(null);
  const [filterPri, setFilterPri] = useState<string>('ALL');
  const [filterStat, setFilterStat] = useState<string>('ALL');

  const filtered = workOrders.filter(wo =>
    (filterPri === 'ALL' || wo.pri === filterPri) &&
    (filterStat === 'ALL' || wo.stat === filterStat)
  );

  return (
    <div style={{ padding: 16 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--co-text-primary)' }}>
          WORK ORDERS
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)' }}>
          // CMMS
        </span>

        {/* Filters */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {(['ALL', 'P1', 'P2', 'P3']).map(p => (
            <button key={p} onClick={() => setFilterPri(p)} style={{
              background: filterPri === p ? 'rgba(0,212,255,0.12)' : 'transparent',
              border: `1px solid ${filterPri === p ? 'var(--co-border-active)' : 'var(--co-border-subtle)'}`,
              borderRadius: 'var(--radius-sm)', color: filterPri === p ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
              fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wide)',
              padding: '4px 10px', cursor: 'pointer', transition: 'all 150ms',
            }}>{p}</button>
          ))}
          <select value={filterStat} onChange={e => setFilterStat(e.target.value)} style={{
            background: 'var(--co-bg-elevated)', border: '1px solid var(--co-border-subtle)',
            borderRadius: 'var(--radius-sm)', color: 'var(--co-text-secondary)',
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', padding: '4px 8px', cursor: 'pointer', outline: 'none',
          }}>
            <option value="ALL">ALL STATUS</option>
            <option value="OVERDUE">OVERDUE</option>
            <option value="IN_PROGRESS">IN PROGRESS</option>
            <option value="DISPATCHED">DISPATCHED</option>
            <option value="SCHEDULED">SCHEDULED</option>
          </select>
        </div>
      </div>

      {/* Analytics grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 12, marginBottom: 12 }}>
        <ChartCard title="VELOCITY" code="CREATED VS CLOSED · 14D">
          <WorkOrderVelocity height={180} />
        </ChartCard>
        <ChartCard title="PRIORITY MIX" code="OPEN WOS">
          <Donut
            data={[
              { name: 'P1', value: workOrders.filter(w => w.pri === 'P1').length || 1 },
              { name: 'P2', value: workOrders.filter(w => w.pri === 'P2').length || 1 },
              { name: 'P3', value: workOrders.filter(w => w.pri === 'P3').length || 1 },
            ]}
            centerLabel="OPEN"
            centerValue={String(workOrders.length)}
            height={200}
          />
        </ChartCard>
        <ChartCard title="AGING" code="HOURS OPEN">
          <Histogram
            bins={[
              { label: '<1h', count: 3 },
              { label: '1–4', count: 7 },
              { label: '4–12', count: 9 },
              { label: '12–24', count: 5 },
              { label: '>24', count: 4 },
            ]}
            height={180}
          />
        </ChartCard>
        <ChartCard title="VENDOR PERFORMANCE" code="ON-TIME %">
          <RankedBar
            items={[
              { label: 'Otis Indonesia', value: 96, color: '#00FF88' },
              { label: 'Trane Asia', value: 91, color: '#00FF88' },
              { label: 'Siemens BT', value: 88, color: '#00D4FF' },
              { label: 'Axis Indonesia', value: 84, color: '#00D4FF' },
              { label: 'HID Mitra', value: 79, color: '#FF8C00' },
              { label: 'PT Triguna', value: 64, color: '#FF4500' },
            ]}
            unit="%"
            height={200}
          />
        </ChartCard>
        <ChartCard title="STATUS FLOW" code="LIFECYCLE">
          <Sankey {...mockSankey()} height={220} />
        </ChartCard>
      </div>

      <Rail label={`${filtered.length} WORK ORDERS`} />

      {/* Table */}
      <div style={{ marginTop: 8, border: '1px solid var(--co-border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
        {/* Table header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '90px 70px 1fr 60px 60px 140px 120px',
          background: 'var(--co-bg-elevated)',
          borderBottom: '1px solid var(--co-border-subtle)',
          padding: '8px 12px',
          gap: 12,
        }}>
          {['ID', 'BUILDING', 'SUBJECT', 'PRI', 'AGE', 'VENDOR', 'STATUS'].map(h => (
            <span key={h} style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase' }}>
              {h}
            </span>
          ))}
        </div>

        {filtered.map((wo, i) => (
          <div
            key={wo.id}
            onClick={() => setSelected(wo)}
            style={{
              display: 'grid', gridTemplateColumns: '90px 70px 1fr 60px 60px 140px 120px',
              padding: '10px 12px', gap: 12,
              borderBottom: i < filtered.length - 1 ? '1px solid var(--co-border-subtle)' : undefined,
              cursor: 'pointer',
              background: selected?.id === wo.id ? 'var(--co-bg-active)' : 'transparent',
              transition: 'background 150ms',
              alignItems: 'center',
            }}
            onMouseEnter={e => { if (selected?.id !== wo.id) (e.currentTarget as HTMLDivElement).style.background = 'var(--co-bg-hover)'; }}
            onMouseLeave={e => { if (selected?.id !== wo.id) (e.currentTarget as HTMLDivElement).style.background = 'transparent'; }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-cyan-400)' }}>{wo.id}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)' }}>{wo.bld}</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--co-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{wo.subj}</span>
            <Sev kind={PRI_KIND[wo.pri]} label={wo.pri} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)' }}>{wo.age}</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{wo.vendor}</span>
            <Badge kind={STAT_KIND[wo.stat]} label={wo.stat.replace('_', ' ')} />
          </div>
        ))}
      </div>

      {selected && <WorkOrderDetail wo={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
