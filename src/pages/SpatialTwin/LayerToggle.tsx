import { useState } from 'react';

const LAYERS = [
  { id: 'energy',    label: 'ENERGY HEATMAP' },
  { id: 'alarms',    label: 'OPEN ALARMS' },
  { id: 'occupancy', label: 'OCCUPANCY' },
  { id: 'iaq',       label: 'IAQ STATUS' },
  { id: 'wo',        label: 'ACTIVE WOs' },
];

interface LayerToggleProps {
  shiftLeft?: boolean;
}

export function LayerToggle({ shiftLeft = false }: LayerToggleProps) {
  const [active, setActive] = useState<Set<string>>(new Set(['alarms']));

  const toggle = (id: string) => {
    setActive(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div style={{
      position: 'absolute', top: 12, right: shiftLeft ? 332 : 12, zIndex: 5,
      background: 'rgba(5,13,26,0.9)',
      backdropFilter: 'blur(8px)',
      border: '1px solid var(--co-border-default)',
      borderRadius: 'var(--radius-md)',
      padding: '8px 10px',
      minWidth: 160,
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-widest)', textTransform: 'uppercase', marginBottom: 8 }}>
        DATA LAYERS
      </div>
      {LAYERS.map(layer => (
        <button
          key={layer.id}
          onClick={() => toggle(layer.id)}
          style={{
            display: 'flex', alignItems: 'center', gap: 8, width: '100%',
            background: 'transparent', border: 'none', cursor: 'pointer',
            padding: '4px 0', textAlign: 'left',
          }}
        >
          <div style={{
            width: 12, height: 12,
            borderRadius: 'var(--radius-sm)',
            background: active.has(layer.id) ? 'var(--co-cyan-400)' : 'transparent',
            border: `1px solid ${active.has(layer.id) ? 'var(--co-cyan-400)' : 'var(--co-border-default)'}`,
            boxShadow: active.has(layer.id) ? 'var(--shadow-glow-sm)' : undefined,
            flexShrink: 0,
            transition: 'all 150ms',
          }} />
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 9,
            color: active.has(layer.id) ? 'var(--co-text-secondary)' : 'var(--co-text-muted)',
            letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase',
          }}>
            {layer.label}
          </span>
        </button>
      ))}
    </div>
  );
}
