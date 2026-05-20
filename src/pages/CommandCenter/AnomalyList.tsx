import { Panel } from '@/components/ui/Panel';
import { Sev } from '@/components/ui/Sev';
import { Rail } from '@/components/ui/Rail';
import { AGENT_FEED, ALERT_TICKER } from '@/design-system/data';

export function AnomalyList() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Panel title="TOP ANOMALIES" code="AI DETECTED">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {AGENT_FEED.filter(f => f.sev === 'alert' || f.sev === 'wait').slice(0, 4).map((item, i) => (
            <div key={i} style={{
              display: 'flex', gap: 8, alignItems: 'flex-start',
              padding: '6px 8px',
              background: 'var(--co-bg-elevated)',
              borderRadius: 'var(--radius-sm)',
              borderLeft: `2px solid ${item.sev === 'alert' ? 'var(--co-red)' : 'var(--co-amber)'}`,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-cyan-400)', letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', marginBottom: 2 }}>
                  {item.agent}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)' }}>
                  {item.action}
                </div>
              </div>
              <Sev kind={item.sev} />
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="LIVE ALERTS">
        <Rail label="SEVERITY QUEUE" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {ALERT_TICKER.map((a, i) => (
            <div key={i} style={{
              display: 'flex', gap: 8, alignItems: 'center',
              padding: '5px 8px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--co-bg-elevated)',
            }}>
              <Sev kind={a.sev} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)' }}>[{a.code}] {a.bld} </span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {a.msg}
                </span>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', flexShrink: 0 }}>{a.t}</span>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
