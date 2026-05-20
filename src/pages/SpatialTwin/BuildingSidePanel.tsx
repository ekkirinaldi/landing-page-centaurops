import type { ProjectedBuilding } from '@/types/building';
import { Badge } from '@/components/ui/Badge';
import { Sev } from '@/components/ui/Sev';
import { Bar } from '@/components/ui/Bar';
import { X } from 'lucide-react';

interface BuildingSidePanelProps {
  building: ProjectedBuilding;
  onClose: () => void;
}

export function BuildingSidePanel({ building, onClose }: BuildingSidePanelProps) {
  const { live, floorAlerts } = building;

  return (
    <div style={{
      position: 'absolute', right: 0, top: 0, bottom: 0,
      width: 300,
      background: 'rgba(5,13,26,0.95)',
      backdropFilter: 'blur(12px)',
      borderLeft: '1px solid var(--co-border-default)',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
      zIndex: 10,
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 14px',
        borderBottom: '1px solid var(--co-border-subtle)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
            <Badge kind="info" label={building.code} />
            <Badge kind="neutral" label={building.type} />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--co-text-primary)', lineHeight: 1.2 }}>
            {building.name}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', marginTop: 2 }}>
            {building.location} · {building.floors}F · {building.grossArea} m²
          </div>
        </div>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--co-text-muted)', cursor: 'pointer', padding: 0 }}>
          <X size={14} />
        </button>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, borderBottom: '1px solid var(--co-border-subtle)' }}>
        {[
          { label: 'OCCUPANCY', value: `${live.occ}%` },
          { label: 'ENERGY', value: `${(live.energy / 1000).toFixed(1)} MW` },
          { label: 'WATER', value: `${live.water} m³/h` },
          { label: 'IAQ CO₂', value: `${live.co2} ppm` },
          { label: 'ALERTS', value: live.alerts.toString() },
          { label: 'WORK ORDERS', value: live.wo.toString() },
        ].map(({ label, value }) => (
          <div key={label} style={{ padding: '8px 12px', background: 'var(--co-bg-panel)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase' }}>{label}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--co-text-primary)', lineHeight: 1.2 }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Occupancy bar */}
      <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--co-border-subtle)' }}>
        <Bar value={live.occ} label="OCCUPANCY LOAD" showValue height={4} />
      </div>

      {/* Floor alerts */}
      <div style={{ flex: 1, overflow: 'auto', padding: '8px 14px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-widest)', textTransform: 'uppercase', marginBottom: 6 }}>
          FLOOR ALERTS
        </div>
        {floorAlerts.length === 0 ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sev kind="ok" label="NO ACTIVE FLOOR ALERTS" />
          </div>
        ) : floorAlerts.map((fa, i) => (
          <div key={i} style={{
            display: 'flex', gap: 8, alignItems: 'center',
            padding: '5px 8px', marginBottom: 4,
            background: 'var(--co-bg-elevated)',
            borderRadius: 'var(--radius-sm)',
            borderLeft: '2px solid var(--co-amber)',
          }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-amber)' }}>L{fa.floor}</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)', textTransform: 'uppercase' }}>{fa.kind}</span>
            <Sev kind="warn" />
          </div>
        ))}
      </div>
    </div>
  );
}
