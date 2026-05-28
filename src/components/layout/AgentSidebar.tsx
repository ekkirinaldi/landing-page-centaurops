import { X } from 'lucide-react';
import { Live } from '@/components/ui/Live';
import { Sev } from '@/components/ui/Sev';
import { AnimatedStatValue } from '@/components/ui/AnimatedStatValue';
import { AnimatedNumbersInText } from '@/components/ui/AnimatedNumbersInText';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { useAgentSidebarData } from '@/hooks/useAgentSidebarData';
import { useApp } from '@/context/AppContext';

export function AgentSidebar() {
  const { agentSidebarOpen, setAgentSidebarOpen } = useApp();
  const { agentFeed } = usePortfolioData();
  const { stats, feed } = useAgentSidebarData(agentFeed);

  if (!agentSidebarOpen) return null;

  const statCells = [
    { label: 'DEPLOYED', value: String(stats.deployed) },
    { label: 'ACTIONS / HR', value: String(stats.actionsPerHr) },
    { label: 'RESOLUTIONS', value: `${stats.resolutions}%` },
    { label: 'AVG LATENCY', value: `${stats.latency.toFixed(1)}s` },
  ];

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      width: 280,
      zIndex: 20,
      background: 'rgba(5,13,26,0.97)',
      backdropFilter: 'blur(12px)',
      borderLeft: '1px solid var(--co-border-active)',
      boxShadow: '-4px 0 24px rgba(0,0,0,0.45)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        padding: '8px 12px',
        borderBottom: '1px solid var(--co-border-subtle)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 8,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
          letterSpacing: 'var(--tracking-wider)', color: 'var(--co-text-secondary)',
          textTransform: 'uppercase',
        }}>
          AI AGENTS
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Live label="ACTIVE" />
          <button
            type="button"
            onClick={() => setAgentSidebarOpen(false)}
            aria-label="Close AI agents panel"
            style={{
              background: 'transparent',
              border: '1px solid var(--co-border-subtle)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--co-text-muted)',
              width: 22,
              height: 22,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
            }}
          >
            <X size={12} />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 1, borderBottom: '1px solid var(--co-border-subtle)',
      }}>
        {statCells.map(({ label, value }) => (
          <div key={label} style={{ padding: '8px 12px', background: 'var(--co-bg-panel)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase' }}>
              {label}
            </div>
            <AnimatedStatValue
              value={value}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-xl)',
                fontWeight: 600,
                color: 'var(--co-cyan-400)',
                lineHeight: 1.2,
              }}
            />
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
        {feed.map((item, i) => (
          <div key={`${item.agent}-${item.t}-${i}`} style={{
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
              <AnimatedNumbersInText text={item.action} />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', marginTop: 2 }}>
              → <AnimatedNumbersInText text={item.impact} />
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
            id="agent-sidebar-copilot-input"
            name="agent-sidebar-copilot"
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
