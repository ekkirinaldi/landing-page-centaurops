import type { AlertSev } from '@/types/alert';
import { Dot } from './Dot';

interface SevProps {
  kind: AlertSev;
  label?: string;
}

const LABEL_MAP: Record<string, string> = {
  ok:    'OK',
  warn:  'WARN',
  alert: 'ALERT',
  info:  'INFO',
  wait:  'PENDING',
};

export function Sev({ kind, label }: SevProps) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <Dot kind={kind} blink={kind === 'alert'} />
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        letterSpacing: 'var(--tracking-wide)',
        color: kind === 'alert' ? 'var(--co-red)' : kind === 'warn' || kind === 'wait' ? 'var(--co-amber)' : kind === 'ok' ? 'var(--co-green)' : 'var(--co-text-secondary)',
        textTransform: 'uppercase',
      }}>
        {label ?? LABEL_MAP[kind]}
      </span>
    </span>
  );
}
