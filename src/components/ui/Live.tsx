import { Dot } from './Dot';

interface LiveProps {
  label?: string;
  color?: string;
}

export function Live({ label = 'LIVE' }: LiveProps) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      <Dot kind="ok" size={5} blink />
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        letterSpacing: 'var(--tracking-widest)',
        color: 'var(--co-green)',
        textTransform: 'uppercase',
      }}>
        {label}
      </span>
    </span>
  );
}
