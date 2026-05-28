import type { CSSProperties } from 'react';
import { useAnimatedNumber, parseAnimatableValue } from '@/hooks/useAnimatedNumber';

interface AnimatedStatValueProps {
  value: string | number;
  animate?: boolean;
  className?: string;
  style?: CSSProperties;
}

function formatDisplay(n: number, decimals: number): string {
  if (decimals <= 0) return String(Math.round(n));
  return n.toFixed(decimals);
}

export function AnimatedStatValue({
  value, animate = true, className, style,
}: AnimatedStatValueProps) {
  const parsed = parseAnimatableValue(value);
  const { display, isAnimating } = useAnimatedNumber(parsed?.numeric ?? 0, {
    enabled: animate && parsed != null,
    decimals: parsed?.decimals,
  });

  const text = parsed && animate
    ? `${formatDisplay(display, parsed.decimals)}${parsed.suffix}`
    : String(value);

  return (
    <span className={isAnimating ? 'kpi-flash' : className} style={style}>
      {text}
    </span>
  );
}
