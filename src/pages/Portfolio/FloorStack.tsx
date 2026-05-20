import type { FloorAlert } from '@/types/building';

interface FloorStackProps {
  floors: number;
  floorAlerts: FloorAlert[];
}

const ALERT_COLOR: Record<string, string> = {
  hvac: 'var(--co-amber)',
  sec:  'var(--co-red)',
  fire: 'var(--co-red)',
  elev: 'var(--co-amber)',
  water:'var(--co-amber)',
  elec: 'var(--co-red)',
};

export function FloorStack({ floors, floorAlerts }: FloorStackProps) {
  const alertMap = new Map(floorAlerts.map(fa => [fa.floor, fa]));

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column-reverse',
      gap: 1,
      height: Math.min(floors * 5 + floors, 320),
      overflowY: 'auto',
      padding: '4px 2px',
    }}>
      {Array.from({ length: floors }, (_, i) => i + 1).map(f => {
        const alert = alertMap.get(f);
        return (
          <div
            key={f}
            title={alert ? `Floor ${f}: ${alert.kind.toUpperCase()} alert` : `Floor ${f}`}
            style={{
              height: 4,
              background: alert ? ALERT_COLOR[alert.kind] ?? 'var(--co-amber)' : 'rgba(0,212,255,0.2)',
              borderRadius: 1,
              flexShrink: 0,
              boxShadow: alert ? `0 0 4px ${ALERT_COLOR[alert.kind] ?? 'var(--co-amber)'}80` : undefined,
              transition: 'background 300ms',
              cursor: alert ? 'pointer' : 'default',
            }}
          />
        );
      })}
    </div>
  );
}
