import { Spark } from './Spark';
import { useAnimatedNumber, parseAnimatableValue } from '@/hooks/useAnimatedNumber';

interface KPIProps {
  label: string;
  value: string | number;
  unit?: string;
  delta?: string;
  deltaKind?: 'good' | 'bad' | 'neutral';
  sparkData?: number[];
  glow?: boolean;
  large?: boolean;
  animate?: boolean;
}

const DELTA_COLOR: Record<string, string> = {
  good:    'var(--co-green)',
  bad:     'var(--co-red)',
  neutral: 'var(--co-text-muted)',
};

function formatDisplay(n: number, decimals: number): string {
  if (decimals <= 0) return String(Math.round(n));
  return n.toFixed(decimals);
}

function KPIValue({ value, large, animate }: { value: string | number; large?: boolean; animate: boolean }) {
  const parsed = parseAnimatableValue(value);
  const { display, isAnimating } = useAnimatedNumber(parsed?.numeric ?? 0, {
    enabled: animate && parsed != null,
    decimals: parsed?.decimals,
  });

  const text = parsed && animate
    ? `${formatDisplay(display, parsed.decimals)}${parsed.suffix}`
    : String(value);

  return (
    <span
      className={isAnimating ? 'kpi-flash' : undefined}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: large ? 'var(--text-3xl)' : 'var(--text-2xl)',
        fontWeight: 600,
        color: 'var(--co-text-primary)',
        lineHeight: 1,
        letterSpacing: '-0.01em',
      }}
    >
      {text}
    </span>
  );
}

export function KPI({
  label, value, unit, delta, deltaKind = 'neutral', sparkData, glow, large, animate = true,
}: KPIProps) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      padding: '10px 12px',
      background: 'var(--co-bg-panel)',
      border: '1px solid var(--co-border-subtle)',
      borderRadius: 'var(--radius-md)',
      boxShadow: glow ? 'var(--shadow-glow-sm)' : undefined,
      minWidth: 0,
    }}>
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        letterSpacing: 'var(--tracking-wider)',
        color: 'var(--co-text-muted)',
        textTransform: 'uppercase',
      }}>
        {label}
      </span>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <KPIValue value={value} large={large} animate={animate} />
        {unit && (
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--co-text-secondary)',
          }}>
            {unit}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {delta && (
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: DELTA_COLOR[deltaKind],
          }}>
            {delta}
          </span>
        )}
        {sparkData && <Spark data={sparkData} width={60} height={18} />}
      </div>
    </div>
  );
}
