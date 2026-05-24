import { useLocation } from 'react-router-dom';
import { AlertTicker } from '@/components/ui/AlertTicker';
import { ALERT_TICKER } from '@/design-system/data';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { BotMessageSquare, BellDot, LogOut } from 'lucide-react';
import { findClusterByPath } from '@/config/nav';

function resolveBreadcrumb(pathname: string): string {
  const cluster = findClusterByPath(pathname);
  if (!cluster) return 'CENTAUROPS';
  const item = cluster.items.find(i => pathname === i.path || pathname.startsWith(i.path + '/'));
  if (item) return `${cluster.label} // ${item.label.toUpperCase()}`;
  return `${cluster.label} // INSIGHT`;
}

export function TopBar() {
  const location = useLocation();
  const { agentSidebarOpen, setAgentSidebarOpen } = useApp();
  const { user, logout } = useAuth();
  const breadcrumb = resolveBreadcrumb(location.pathname);
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div style={{
      height: 48,
      display: 'flex',
      alignItems: 'center',
      background: 'rgba(5,13,26,0.95)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid var(--co-border-subtle)',
      position: 'relative',
      zIndex: 20,
      gap: 0,
    }}>
      {/* Brand */}
      <div style={{
        width: 64,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRight: '1px solid var(--co-border-subtle)',
        height: '100%',
      }}>
        <div style={{
          width: 28, height: 28,
          border: '1px solid var(--co-cyan-400)',
          borderRadius: 'var(--radius-sm)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-glow-sm)',
          fontFamily: 'var(--font-display)',
          fontSize: 10,
          fontWeight: 700,
          color: 'var(--co-cyan-400)',
          letterSpacing: '0.1em',
        }}>
          CO
        </div>
      </div>

      {/* Breadcrumb */}
      <div style={{
        padding: '0 16px',
        flexShrink: 0,
        borderRight: '1px solid var(--co-border-subtle)',
        height: '100%',
        display: 'flex', alignItems: 'center',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          letterSpacing: 'var(--tracking-wide)',
          color: 'var(--co-text-secondary)',
          textTransform: 'uppercase',
        }}>
          {breadcrumb}
        </span>
      </div>

      {/* Alert ticker */}
      <div style={{ flex: 1, height: '100%', overflow: 'hidden', padding: '0 12px', display: 'flex', alignItems: 'center' }}>
        <AlertTicker alerts={ALERT_TICKER} />
      </div>

      {/* Clock + controls */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '0 12px',
        borderLeft: '1px solid var(--co-border-subtle)',
        height: '100%',
        flexShrink: 0,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--co-text-muted)',
          letterSpacing: 'var(--tracking-wide)',
        }}>
          {timeStr}
        </span>

        <button
          onClick={() => setAgentSidebarOpen(!agentSidebarOpen)}
          title="Toggle AI Agent Sidebar"
          style={{
            background: agentSidebarOpen ? 'rgba(0,212,255,0.12)' : 'transparent',
            border: `1px solid ${agentSidebarOpen ? 'var(--co-border-active)' : 'var(--co-border-subtle)'}`,
            borderRadius: 'var(--radius-sm)',
            color: agentSidebarOpen ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
            width: 28, height: 28,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <BotMessageSquare size={14} />
        </button>

        <button
          title="Alerts"
          style={{
            background: 'transparent',
            border: '1px solid var(--co-border-subtle)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--co-amber)',
            width: 28, height: 28,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <BellDot size={14} />
        </button>

        {user && (
          <span
            title={user.email}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 9,
              color: 'var(--co-text-muted)',
              letterSpacing: 'var(--tracking-wide)',
              maxWidth: 100,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
          </span>
        )}

        <button
          type="button"
          onClick={() => void logout()}
          title="Sign out"
          style={{
            background: 'transparent',
            border: '1px solid var(--co-border-subtle)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--co-text-muted)',
            width: 28, height: 28,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <LogOut size={14} />
        </button>
      </div>
    </div>
  );
}
