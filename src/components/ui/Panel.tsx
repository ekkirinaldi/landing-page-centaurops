import type { ReactNode } from 'react';

interface PanelProps {
  title?: string;
  code?: string;
  action?: ReactNode;
  children: ReactNode;
  glow?: boolean;
  className?: string;
  style?: React.CSSProperties;
  noPad?: boolean;
}

export function Panel({ title, code, action, children, glow, style, noPad }: PanelProps) {
  return (
    <div style={{
      position: 'relative',
      background: 'var(--co-bg-panel)',
      border: '1px solid var(--co-border-default)',
      borderRadius: 'var(--radius-md)',
      boxShadow: glow ? 'var(--shadow-glow-md)' : 'var(--shadow-panel)',
      ...style,
    }}>
      {/* Corner brackets */}
      <span style={{ position: 'absolute', top: -1, left: -1, width: 8, height: 8, borderTop: '2px solid var(--co-cyan-400)', borderLeft: '2px solid var(--co-cyan-400)' }} />
      <span style={{ position: 'absolute', top: -1, right: -1, width: 8, height: 8, borderTop: '2px solid var(--co-cyan-400)', borderRight: '2px solid var(--co-cyan-400)' }} />
      <span style={{ position: 'absolute', bottom: -1, left: -1, width: 8, height: 8, borderBottom: '2px solid var(--co-cyan-400)', borderLeft: '2px solid var(--co-cyan-400)' }} />
      <span style={{ position: 'absolute', bottom: -1, right: -1, width: 8, height: 8, borderBottom: '2px solid var(--co-cyan-400)', borderRight: '2px solid var(--co-cyan-400)' }} />

      {/* Title rail */}
      {(title || code || action) && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '6px 12px',
          borderBottom: '1px solid var(--co-border-subtle)',
          gap: 8,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {title && (
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                letterSpacing: 'var(--tracking-wider)',
                color: 'var(--co-text-secondary)',
                textTransform: 'uppercase',
              }}>
                {title}
              </span>
            )}
            {code && (
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                color: 'var(--co-text-muted)',
                letterSpacing: 'var(--tracking-wide)',
              }}>
                // {code}
              </span>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}

      {/* Body */}
      <div style={noPad ? undefined : { padding: 12 }}>
        {children}
      </div>
    </div>
  );
}
