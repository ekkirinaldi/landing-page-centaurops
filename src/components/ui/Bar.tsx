import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';

interface BarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  height?: number;
  color?: 'cyan' | 'green' | 'amber' | 'red';
  animate?: boolean;
}

const COLOR_MAP = {
  cyan:  { fill: 'var(--co-cyan-400)',  glow: 'rgba(0,212,255,0.4)' },
  green: { fill: 'var(--co-green)',     glow: 'rgba(0,255,136,0.4)' },
  amber: { fill: 'var(--co-amber)',     glow: 'rgba(255,140,0,0.4)' },
  red:   { fill: 'var(--co-red)',       glow: 'rgba(255,69,0,0.4)'  },
};

function resolveColor(value: number, max: number): 'green' | 'cyan' | 'amber' | 'red' {
  const pct = value / max;
  if (pct < 0.6) return 'green';
  if (pct < 0.8) return 'cyan';
  if (pct < 0.92) return 'amber';
  return 'red';
}

export function Bar({
  value, max = 100, label, showValue = false, height = 3, color, animate = true,
}: BarProps) {
  const { display } = useAnimatedNumber(value, { enabled: animate, decimals: 0 });
  const shown = animate ? display : value;
  const pct = Math.min(100, Math.max(0, (shown / max) * 100));
  const c = color ?? resolveColor(shown, max);
  const { fill, glow } = COLOR_MAP[c];
  const suffix = max === 100 ? '%' : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {label && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', textTransform: 'uppercase', letterSpacing: 'var(--tracking-wide)' }}>
              {label}
            </span>
          )}
          {showValue && (
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: fill }}>
              {Math.round(shown)}{suffix}
            </span>
          )}
        </div>
      )}
      <div style={{ height, background: 'rgba(0,212,255,0.1)', borderRadius: 1, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: fill,
          boxShadow: `0 0 4px ${glow}`,
          borderRadius: 1,
          transition: 'width 400ms ease-in-out',
        }} />
      </div>
    </div>
  );
}
