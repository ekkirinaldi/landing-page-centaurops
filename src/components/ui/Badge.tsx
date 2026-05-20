import type { AlertSev } from '@/types/alert';

interface BadgeProps {
  kind?: AlertSev | 'neutral';
  label: string;
  glow?: boolean;
}

const STYLES: Record<string, { color: string; bg: string; border: string }> = {
  ok:      { color: 'var(--co-green)',   bg: 'rgba(0,255,136,0.08)',   border: 'var(--co-border-success)' },
  warn:    { color: 'var(--co-amber)',   bg: 'rgba(255,140,0,0.08)',   border: 'rgba(255,140,0,0.40)'     },
  alert:   { color: 'var(--co-red)',     bg: 'rgba(255,69,0,0.08)',    border: 'var(--co-border-alert)'   },
  info:    { color: 'var(--co-cyan-400)',bg: 'rgba(0,212,255,0.08)',   border: 'var(--co-border-default)' },
  wait:    { color: 'var(--co-amber)',   bg: 'rgba(255,140,0,0.06)',   border: 'rgba(255,140,0,0.30)'     },
  neutral: { color: 'var(--co-text-secondary)', bg: 'rgba(0,212,255,0.04)', border: 'var(--co-border-subtle)' },
};

export function Badge({ kind = 'info', label, glow }: BadgeProps) {
  const s = STYLES[kind] ?? STYLES.info;
  return (
    <span style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-xs)',
      letterSpacing: 'var(--tracking-wider)',
      textTransform: 'uppercase',
      color: s.color,
      background: s.bg,
      border: `1px solid ${s.border}`,
      borderRadius: 'var(--radius-sm)',
      padding: '1px 6px',
      whiteSpace: 'nowrap',
      boxShadow: glow ? `0 0 8px ${s.color}50` : undefined,
    }}>
      {label}
    </span>
  );
}
