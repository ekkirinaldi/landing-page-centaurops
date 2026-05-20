interface DotProps {
  kind?: 'ok' | 'warn' | 'alert' | 'info' | 'wait' | 'muted';
  size?: number;
  blink?: boolean;
}

const COLOR_MAP: Record<string, string> = {
  ok:    'var(--co-green)',
  warn:  'var(--co-amber)',
  alert: 'var(--co-red)',
  info:  'var(--co-cyan-400)',
  wait:  'var(--co-amber)',
  muted: 'var(--co-text-muted)',
};

export function Dot({ kind = 'info', size = 6, blink = false }: DotProps) {
  return (
    <span
      className={blink ? 'blink' : ''}
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        background: COLOR_MAP[kind] ?? COLOR_MAP.info,
        flexShrink: 0,
      }}
    />
  );
}
