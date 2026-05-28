import { useNavigate } from 'react-router-dom';
import type { ProjectedBuilding } from '@/types/building';
import { hasSpatialTwinMap } from '@/design-system/data';
import { Badge } from '@/components/ui/Badge';
import { Dot } from '@/components/ui/Dot';
import { Bar } from '@/components/ui/Bar';
import { MapPin } from 'lucide-react';

interface BuildingCardProps {
  building: ProjectedBuilding;
}

const TYPE_KIND = { OFFICE: 'info', RETAIL: 'warn', HOTEL: 'neutral' } as const;

export function BuildingCard({ building }: BuildingCardProps) {
  const navigate = useNavigate();
  const { live } = building;
  const statusKind = live.alerts > 2 ? 'alert' : live.alerts > 0 ? 'warn' : 'ok';
  const hasSpatialTwin = hasSpatialTwinMap(building.id);

  return (
    <div
      onClick={() => navigate(`/portfolio/buildings/${building.id}`)}
      style={{
        background: 'var(--co-bg-panel)',
        border: '1px solid var(--co-border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: 14,
        cursor: 'pointer',
        transition: 'border-color 150ms, box-shadow 150ms',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--co-border-active)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-glow-sm)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--co-border-subtle)';
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
      }}
    >
      {/* Corner accent */}
      <span style={{ position: 'absolute', top: 0, right: 0, width: 6, height: 6, borderTop: '2px solid var(--co-cyan-400)', borderRight: '2px solid var(--co-cyan-400)' }} />

      {/* Header */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center' }}>
        <Badge kind={TYPE_KIND[building.type]} label={building.code} />
        <Badge kind="neutral" label={building.type} />
        <div style={{ marginLeft: 'auto' }}>
          <Dot kind={statusKind} size={7} blink={live.alerts > 2} />
        </div>
      </div>

      {/* Name */}
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--co-text-primary)', marginBottom: 2, lineHeight: 1.2 }}>
        {building.name}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', marginBottom: 10 }}>
        {building.location} · {building.floors}F
      </div>

      {/* KPI grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
        {[
          { label: 'OCC', value: `${live.occ}%` },
          { label: 'ENERGY', value: `${(live.energy/1000).toFixed(1)} MW` },
          { label: 'ALARMS', value: live.alerts.toString() },
          { label: 'WOs', value: live.wo.toString() },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: 'var(--co-bg-elevated)', borderRadius: 'var(--radius-sm)', padding: '5px 8px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase' }}>{label}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--co-text-primary)', lineHeight: 1.2 }}>{value}</div>
          </div>
        ))}
      </div>

      <Bar value={live.occ} label="OCCUPANCY LOAD" showValue height={3} />

      {hasSpatialTwin && (
        <button
          type="button"
          id={`building-map-${building.id}`}
          name={`building-map-${building.id}`}
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/overview/spatial-twin?building=${building.id}`);
          }}
          style={{
            marginTop: 10,
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            background: 'rgba(0,212,255,0.08)',
            border: '1px solid var(--co-border-subtle)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--co-cyan-400)',
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            letterSpacing: 'var(--tracking-wide)',
            padding: '5px 8px',
            cursor: 'pointer',
          }}
        >
          <MapPin size={10} />
          OPEN IN SPATIAL TWIN
        </button>
      )}
    </div>
  );
}
