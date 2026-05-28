import type { CSSProperties } from 'react';
import { useMemo } from 'react';
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber';
import { splitNumericText } from '@/utils/numericText';

interface AnimatedNumbersInTextProps {
  text: string;
  animate?: boolean;
  style?: CSSProperties;
}

function AnimatedNumberPart({
  value, decimals, animate,
}: { value: number; decimals: number; animate: boolean }) {
  const { display } = useAnimatedNumber(value, { enabled: animate, decimals });
  if (!animate) return <>{decimals > 0 ? value.toFixed(decimals) : Math.round(value)}</>;
  return <>{decimals > 0 ? display.toFixed(decimals) : Math.round(display)}</>;
}

export function AnimatedNumbersInText({ text, animate = true, style }: AnimatedNumbersInTextProps) {
  const parts = useMemo(() => splitNumericText(text), [text]);

  return (
    <span style={style}>
      {parts.map((part, i) => {
        if (part.type === 'text') {
          return <span key={i}>{part.text}</span>;
        }
        return (
          <AnimatedNumberPart
            key={i}
            value={part.value ?? 0}
            decimals={part.decimals ?? 0}
            animate={animate}
          />
        );
      })}
    </span>
  );
}
