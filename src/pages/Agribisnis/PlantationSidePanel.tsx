import type { ProjectedPlantation } from '@/types/plantation';
import { COMMODITY_COLOR, COMMODITY_LABEL, PLANTATION_IMAGES } from '@/design-system/agriculture';
import { Badge } from '@/components/ui/Badge';
import { X, Factory, Leaf } from 'lucide-react';

interface PlantationSidePanelProps {
  plantation: ProjectedPlantation;
  onClose: () => void;
}

const COMMODITY_KIND = {
  PALM:      'ok',
  SUGAR:     'warn',
  TEA:       'info',
  LIVESTOCK: 'wait',
  HQ:        'neutral',
} as const;

export function PlantationSidePanel({ plantation, onClose }: PlantationSidePanelProps) {
  const { live, base } = plantation;
  const imageSrc = PLANTATION_IMAGES[plantation.id];
  const commodityColor = COMMODITY_COLOR[plantation.commodity];

  const rows: Array<{ label: string; value: string }> = [
    { label: 'COMMODITY',  value: COMMODITY_LABEL[plantation.commodity] },
    { label: 'PROVINCE',   value: plantation.province },
    { label: 'PARENT',     value: plantation.parent },
    { label: 'AREA',       value: base.hectares > 0 ? `${base.hectares.toLocaleString()} ha` : '—' },
    { label: 'MILL',       value: plantation.hasMill ? `${plantation.millCapacityTph ?? '?'} tph` : 'No mill on-site' },
    { label: 'THROUGHPUT', value: base.yieldTph > 0 ? `${live.throughput} tph` : '—' },
    { label: 'CPO OUTPUT', value: base.cpoOutputTpd ? `${base.cpoOutputTpd.toLocaleString()} t/day` : '—' },
    { label: 'WORKERS',    value: base.workers.toLocaleString() },
    { label: 'ESG SCORE',  value: `${base.esgScore} / 100` },
    { label: 'ALERTS',     value: String(live.alerts) },
    { label: 'OPEN WO',    value: String(base.wo) },
  ];

  return (
    <div style={{
      position: 'absolute', right: 0, top: 0, bottom: 0,
      width: 340,
      background: 'rgba(5,13,26,0.97)',
      backdropFilter: 'blur(12px)',
      borderLeft: '1px solid var(--co-border-active)',
      boxShadow: 'var(--shadow-glow-md)',
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
      zIndex: 25,
    }}>
      <div style={{
        padding: '12px 14px',
        borderBottom: '1px solid var(--co-border-subtle)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 4, flexWrap: 'wrap' }}>
            <Badge kind={COMMODITY_KIND[plantation.commodity]} label={plantation.code} />
            <Badge kind="neutral" label={COMMODITY_LABEL[plantation.commodity]} />
            {plantation.hasMill && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 3,
                fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-amber)',
                letterSpacing: 'var(--tracking-wide)',
                border: '1px solid rgba(255,140,0,0.3)',
                borderRadius: 'var(--radius-sm)',
                padding: '1px 5px',
              }}>
                <Factory size={9} /> MILL
              </span>
            )}
          </div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 600,
            color: 'var(--co-text-primary)', lineHeight: 1.2,
          }}>
            {plantation.name}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
            color: 'var(--co-text-muted)', marginTop: 2,
          }}>
            {plantation.location}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 9, color: '#4ADE80',
            letterSpacing: 'var(--tracking-wide)', marginTop: 4,
            display: 'inline-flex', alignItems: 'center', gap: 4,
          }}>
            <Leaf size={9} /> ARTHA GRAHA AGRIBISNIS
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close plantation detail"
          style={{
            background: 'transparent', border: 'none', color: 'var(--co-text-muted)',
            cursor: 'pointer', padding: 0,
          }}
        >
          <X size={14} />
        </button>
      </div>

      <div style={{
        width: '100%',
        height: 140,
        flexShrink: 0,
        borderBottom: '1px solid var(--co-border-subtle)',
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(135deg, ${commodityColor}33 0%, rgba(5,13,26,0.95) 100%)`,
      }}>
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${plantation.shortName} site`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        ) : null}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(5,13,26,0.55) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />
      </div>

      <div style={{ padding: 14, overflowY: 'auto', flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {rows.map(({ label, value }, i) => (
            <div
              key={label}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 0',
                borderBottom: i < rows.length - 1 ? '1px solid var(--co-border-subtle)' : 'none',
              }}
            >
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)',
              }}>
                {label}
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
                color: 'var(--co-text-primary)',
              }}>
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
