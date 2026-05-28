export interface NumericTextPart {
  type: 'text' | 'num';
  text?: string;
  value?: number;
  decimals?: number;
}

function normalizeMinus(text: string): string {
  return text.replace(/\u2212/g, '-');
}

export function splitNumericText(text: string): NumericTextPart[] {
  const normalized = normalizeMinus(text);
  const parts: NumericTextPart[] = [];
  const re = /(-?\d+\.?\d*)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(normalized)) !== null) {
    if (match.index > last) {
      parts.push({ type: 'text', text: text.slice(last, match.index) });
    }
    const raw = match[1];
    const dot = raw.indexOf('.');
    parts.push({
      type: 'num',
      value: parseFloat(raw),
      decimals: dot >= 0 ? raw.length - dot - 1 : 0,
    });
    last = match.index + raw.length;
  }
  if (last < text.length) {
    parts.push({ type: 'text', text: text.slice(last) });
  }
  return parts;
}

export function driftNumericText(text: string, jitter: number): string {
  return normalizeMinus(text).replace(/-?\d+\.?\d*/g, (match) => {
    const n = parseFloat(match);
    if (!Number.isFinite(n)) return match;
    const delta = (Math.random() - 0.5) * jitter * 2;
    const next = n + delta;
    const dot = match.indexOf('.');
    if (dot >= 0) {
      const decimals = match.length - dot - 1;
      return next.toFixed(decimals);
    }
    return String(Math.round(next));
  });
}
