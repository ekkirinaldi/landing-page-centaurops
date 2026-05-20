import type { AlertTicker as AlertTickerType } from '@/types/alert';

interface AlertTickerProps {
  alerts: AlertTickerType[];
}

const SEV_COLOR: Record<string, string> = {
  alert: 'var(--co-red)',
  warn:  'var(--co-amber)',
  info:  'var(--co-cyan-400)',
  ok:    'var(--co-green)',
  wait:  'var(--co-amber)',
};

export function AlertTicker({ alerts }: AlertTickerProps) {
  if (!alerts.length) return null;

  const items = [...alerts, ...alerts]; // duplicate for seamless loop

  return (
    <div style={{
      overflow: 'hidden',
      flex: 1,
      height: '100%',
      display: 'flex',
      alignItems: 'center',
    }}>
      <div style={{
        display: 'flex',
        gap: 32,
        animation: 'ticker-scroll 30s linear infinite',
        whiteSpace: 'nowrap',
      }}>
        {items.map((a, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: SEV_COLOR[a.sev] ?? 'var(--co-text-secondary)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}>
            <span style={{ color: 'var(--co-text-muted)' }}>{a.t}</span>
            <span style={{ color: 'var(--co-text-muted)' }}>[{a.code}]</span>
            <span style={{ color: SEV_COLOR[a.sev] }}>{a.bld}</span>
            <span>{a.msg}</span>
            <span style={{ color: 'var(--co-border-default)', marginLeft: 8 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
