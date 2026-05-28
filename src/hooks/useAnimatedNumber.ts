import { useState, useEffect, useRef } from 'react';

interface UseAnimatedNumberOptions {
  duration?: number;
  enabled?: boolean;
  decimals?: number;
}

export function useAnimatedNumber(
  target: number,
  options: UseAnimatedNumberOptions = {},
): { display: number; isAnimating: boolean } {
  const { duration = 600, enabled = true, decimals } = options;
  const [display, setDisplay] = useState(target);
  const [isAnimating, setIsAnimating] = useState(false);
  const fromRef = useRef(target);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (frameRef.current != null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    if (!enabled || !Number.isFinite(target)) {
      fromRef.current = target;
      setDisplay(target);
      setIsAnimating(false);
      return;
    }

    if (target === fromRef.current) return;

    const from = fromRef.current;
    const start = performance.now();
    setIsAnimating(true);

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const raw = from + (target - from) * eased;
      const next = decimals != null
        ? Math.round(raw * Math.pow(10, decimals)) / Math.pow(10, decimals)
        : raw;
      setDisplay(next);
      if (t < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        fromRef.current = target;
        setIsAnimating(false);
        frameRef.current = null;
      }
    };

    frameRef.current = requestAnimationFrame(step);

    return () => {
      if (frameRef.current != null) cancelAnimationFrame(frameRef.current);
    };
  }, [target, duration, enabled, decimals]);

  return { display, isAnimating };
}

/** Parse a KPI value into a numeric target when possible. */
export function parseAnimatableValue(value: string | number): {
  numeric: number;
  decimals: number;
  suffix: string;
} | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    const str = String(value);
    const dot = str.indexOf('.');
    return {
      numeric: value,
      decimals: dot >= 0 ? str.length - dot - 1 : 0,
      suffix: '',
    };
  }
  const match = String(value).trim().match(/^([\d,]+\.?\d*)(.*)$/);
  if (!match) return null;
  const numeric = parseFloat(match[1].replace(/,/g, ''));
  if (!Number.isFinite(numeric)) return null;
  const dot = match[1].indexOf('.');
  return {
    numeric,
    decimals: dot >= 0 ? match[1].length - dot - 1 : 0,
    suffix: match[2] ?? '',
  };
}
