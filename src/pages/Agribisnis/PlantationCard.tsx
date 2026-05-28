import { useNavigate } from 'react-router-dom';
import type { ProjectedPlantation } from '@/types/plantation';
import { COMMODITY_LABEL } from '@/design-system/agriculture';
import { Badge } from '@/components/ui/Badge';
import { Dot } from '@/components/ui/Dot';
import { MapPin, Factory } from 'lucide-react';

interface PlantationCardProps {
  plantation: ProjectedPlantation;
}

const COMMODITY_KIND = {
  PALM:      'ok',
  SUGAR:     'warn',
  TEA:       'info',
  LIVESTOCK: 'wait',
  HQ:        'neutral',
} as const;

export function PlantationCard({ plantation }: PlantationCardProps) {
  const navigate = useNavigate();
  const { live } = plantation;
  const statusKind = live.alerts > 2 ? 'alert' : live.alerts > 0 ? 'warn' : 'ok';

  return (
    <div
      onClick={() => navigate(`/agribisnis/atlas?site=${plantation.id}`)}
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
      <span style={{
        position: 'absolute', top: 0, right: 0, width: 6, height: 6,
        borderTop: '2px solid var(--co-cyan-400)',
        borderRight: '2px solid var(--co-cyan-400)',
      }} />

      <div style={{ display: 'flex', gap: 6, marginBottom: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <Badge kind={COMMODITY_KIND[plantation.commodity]} label={plantation.code} />
        <Badge kind="neutral" label={COMMODITY_LABEL[plantation.commodity]} />
        {plantation.hasMill && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 3,
            fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-amber)',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            <Factory size={9} /> MILL
          </span>
        )}
        <div style={{ marginLeft: 'auto' }}>
          <Dot kind={statusKind} size={7} blink={live.alerts > 2} />
        </div>
      </div>

      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 600,
        color: 'var(--co-text-primary)', marginBottom: 2, lineHeight: 1.2,
      }}>
        {plantation.shortName}
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
        color: 'var(--co-text-muted)', marginBottom: 10,
        display: 'flex', alignItems: 'center', gap: 4,
      }}>
        <MapPin size={9} /> {plantation.location}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 8 }}>
        {[
          { label: 'AREA',       value: plantation.base.hectares > 0 ? `${(plantation.base.hectares / 1000).toFixed(1)} kHa` : '—' },
          { label: 'MILL CAP',   value: plantation.millCapacityTph ? `${plantation.millCapacityTph} tph` : '—' },
          { label: 'WORKERS',    value: plantation.base.workers.toLocaleString() },
          { label: 'ESG',        value: String(plantation.base.esgScore) },
        ].map(({ label, value }) => (
          <div key={label} style={{
            background: 'var(--co-bg-elevated)',
            borderRadius: 'var(--radius-sm)',
            padding: '5px 8px',
          }}>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 9,
              color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)',
              textTransform: 'uppercase',
            }}>
              {label}
            </div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 600,
              color: 'var(--co-text-primary)', lineHeight: 1.2,
            }}>
              {value}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/agribisnis/atlas?site=${plantation.id}`);
        }}
        style={{
          marginTop: 4,
          width: '100%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 6,
          background: 'rgba(0,212,255,0.08)',
          border: '1px solid var(--co-border-subtle)',
          borderRadius: 'var(--radius-sm)',
          color: 'var(--co-cyan-400)',
          fontFamily: 'var(--font-mono)', fontSize: 9,
          letterSpacing: 'var(--tracking-wide)',
          padding: '5px 8px',
          cursor: 'pointer',
        }}
      >
        <MapPin size={10} />
        SHOW ON ATLAS
      </button>
    </div>
  );
}
