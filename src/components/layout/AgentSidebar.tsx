import { Live } from '@/components/ui/Live';
import { Sev } from '@/components/ui/Sev';
import { AGENT_FEED } from '@/design-system/data';
import { useApp } from '@/context/AppContext';

export function AgentSidebar() {
  const { agentSidebarOpen } = useApp();

  if (!agentSidebarOpen) return null;

  return (
    <div style={{
      width: 280,
      flexShrink: 0,
      height: '100%',
      background: 'var(--co-bg-void)',
      borderLeft: '1px solid var(--co-border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '8px 12px',
        borderBottom: '1px solid var(--co-border-subtle)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
          letterSpacing: 'var(--tracking-wider)', color: 'var(--co-text-secondary)',
          textTransform: 'uppercase',
        }}>
          AI AGENTS
        </span>
        <Live label="ACTIVE" />
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 1, borderBottom: '1px solid var(--co-border-subtle)',
      }}>
        {[
          { label: 'DEPLOYED', value: '7' },
          { label: 'ACTIONS / HR', value: '142' },
          { label: 'RESOLUTIONS', value: '94%' },
          { label: 'AVG LATENCY', value: '1.8s' },
        ].map(({ label, value }) => (
          <div key={label} style={{ padding: '8px 12px', background: 'var(--co-bg-panel)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase' }}>
              {label}
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--co-cyan-400)', lineHeight: 1.2 }}>
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* Feed */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 0' }}>
        <div style={{ padding: '4px 12px', borderBottom: '1px solid var(--co-border-subtle)', marginBottom: 4 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-widest)', textTransform: 'uppercase' }}>
            ACTIVITY FEED
          </span>
        </div>
        {AGENT_FEED.map((item, i) => (
          <div key={i} style={{
            padding: '6px 12px',
            borderLeft: `2px solid ${item.sev === 'alert' ? 'var(--co-red)' : item.sev === 'warn' || item.sev === 'wait' ? 'var(--co-amber)' : 'var(--co-green)'}`,
            marginLeft: 8,
            marginBottom: 2,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wide)' }}>
                {item.t}
              </span>
              <Sev kind={item.sev} />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-cyan-400)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', marginBottom: 2 }}>
              {item.agent}
            </div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)', lineHeight: 1.4 }}>
              {item.action}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', marginTop: 2 }}>
              → {item.impact}
            </div>
          </div>
        ))}
      </div>

      {/* Copilot input */}
      <div style={{ padding: 8, borderTop: '1px solid var(--co-border-subtle)' }}>
        <div style={{
          display: 'flex', gap: 6, alignItems: 'center',
          background: 'var(--co-bg-elevated)',
          border: '1px solid var(--co-border-default)',
          borderRadius: 'var(--radius-md)',
          padding: '6px 10px',
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)' }}>›</span>
          <input
            type="text"
            placeholder="Ask the platform…"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'var(--co-text-primary)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
