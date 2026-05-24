import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { Panel } from '@/components/ui/Panel';
import { Sev } from '@/components/ui/Sev';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function IntelligenceCopilot() {
  const { agentFeed } = usePortfolioData();

  return (
    <TopicScaffold
      title="AI COPILOT"
      code="AGENT FEED / CONVERSATIONAL OPS"
      kpis={[
        { label: 'Actions',     value: String(agentFeed.length), delta: 'Last 15 min',          deltaKind: 'neutral' },
        { label: 'Auto-Closed', value: String(agentFeed.filter(a => a.sev === 'ok').length), delta: 'No human input', deltaKind: 'good' },
        { label: 'Active Agents', value: '8',                    delta: 'Domains covered',      deltaKind: 'good' },
        { label: 'Avg. Latency', value: '420', unit: 'ms',       delta: 'p95 last hour',        deltaKind: 'good' },
      ]}
      panels={
        <Panel title="LIVE AGENT FEED" code="REVERSE-CHRONO">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {agentFeed.slice(0, 6).map(a => (
              <div key={a.t + a.agent} style={{ display: 'grid', gridTemplateColumns: '80px 160px 1fr 120px', gap: 12, alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)' }}>{a.t}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-cyan-400)' }}>{a.agent}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--co-text-primary)' }}>{a.action}</span>
                <Sev kind={a.sev} label={a.impact} />
              </div>
            ))}
          </div>
        </Panel>
      }
    />
  );
}
