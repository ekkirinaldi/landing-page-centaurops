interface RailProps {
  label?: string;
  labelRight?: string;
}

export function Rail({ label, labelRight }: RailProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '8px 0' }}>
      {label && (
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          letterSpacing: 'var(--tracking-wider)',
          color: 'var(--co-text-muted)',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>
          {label}
        </span>
      )}
      <div style={{ flex: 1, height: 1, background: 'var(--co-border-subtle)' }} />
      {labelRight && (
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          letterSpacing: 'var(--tracking-wider)',
          color: 'var(--co-text-muted)',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>
          {labelRight}
        </span>
      )}
    </div>
  );
}
