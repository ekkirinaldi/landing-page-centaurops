import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { Panel } from '@/components/ui/Panel';
import { Sev } from '@/components/ui/Sev';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function IntelligenceAlarms() {
  const { alertTicker } = usePortfolioData();
  const crit = alertTicker.filter(a => a.sev === 'alert').length;
  const warn = alertTicker.filter(a => a.sev === 'warn').length;

  return (
    <TopicScaffold
      title="ALARMS & INCIDENTS"
      code="ACROSS BMS / IoT / SECURITY / FIRE"
      kpis={[
        { label: 'Open Alarms', value: String(alertTicker.length), delta: 'Real-time',           deltaKind: 'neutral' },
        { label: 'Critical',    value: String(crit),               delta: crit > 0 ? 'Page on-call' : 'None', deltaKind: crit > 0 ? 'bad' : 'good' },
        { label: 'Warnings',    value: String(warn),               delta: 'Below P1',            deltaKind: 'neutral' },
        { label: 'MTTR',        value: '14', unit: 'min',          delta: 'Last 30 days',        deltaKind: 'good' },
      ]}
      panels={
        <Panel title="ACTIVE ALARM QUEUE" code={`${alertTicker.length} OPEN`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {alertTicker.map(a => (
              <div key={a.code} style={{ display: 'grid', gridTemplateColumns: '90px 80px 1fr 100px 80px', gap: 12, alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-cyan-400)' }}>{a.code}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)' }}>{a.bld}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--co-text-primary)' }}>{a.msg}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)' }}>{a.t}</span>
                <Sev kind={a.sev} label={a.sev.toUpperCase()} />
              </div>
            ))}
          </div>
        </Panel>
      }
    />
  );
}
