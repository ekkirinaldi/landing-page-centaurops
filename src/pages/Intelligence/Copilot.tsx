import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { Panel } from '@/components/ui/Panel';
import { Sev } from '@/components/ui/Sev';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Histogram } from '@/components/charts/Histogram';
import { Heatmap } from '@/components/charts/Heatmap';
import { Donut } from '@/components/charts/Donut';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend, mockHeatmap } from '@/design-system/data';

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
      charts={(
        <>
          <ChartCard title="ACTIONS / HOUR" code="24H">
            <TrendLine
              series={[{ name: 'Actions', data: mockTrend(24, 22, 8, 131), color: '#00D4FF' }]}
              labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              height={200}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="LATENCY DIST." code="MS · p95 BUCKET">
            <Histogram
              bins={[
                { label: '<200', count: 22 },
                { label: '200–400', count: 38 },
                { label: '400–800', count: 18 },
                { label: '800–1500', count: 6 },
                { label: '>1500', count: 2 },
              ]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="AGENT ACTIVITY" code="HOUR × AGENT">
            <Heatmap
              matrix={mockHeatmap(8, 24, 137)}
              xLabels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              yLabels={['HVAC_OPT','TRIAGE','TENANT','OCC_PRED','WORK_ORD','ESG','SEC_VIS','ENE_FCST']}
              height={240}
              valueLabel="actions"
            />
          </ChartCard>
          <ChartCard title="SEVERITY MIX" code="OUTCOMES">
            <Donut
              data={[
                { name: 'OK', value: agentFeed.filter(a => a.sev === 'ok').length || 6 },
                { name: 'WAIT', value: agentFeed.filter(a => a.sev === 'wait').length || 3 },
                { name: 'ALERT', value: agentFeed.filter(a => a.sev === 'alert').length || 1 },
              ]}
              centerLabel="EVENTS"
              centerValue={String(agentFeed.length)}
              height={200}
            />
          </ChartCard>
        </>
      )}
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
