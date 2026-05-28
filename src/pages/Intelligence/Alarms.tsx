import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { Panel } from '@/components/ui/Panel';
import { Sev } from '@/components/ui/Sev';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { StackedArea } from '@/components/charts/StackedArea';
import { Sankey } from '@/components/charts/Sankey';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend, mockMultiSeries } from '@/design-system/data';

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
      charts={(
        <>
          <ChartCard title="ALARM VOLUME" code="24H">
            <TrendLine
              series={[{ name: 'Alarms', data: mockTrend(24, 6, 4, 151), color: '#FF8C00' }]}
              labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              height={200}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="MTTR TREND" code="MIN · 14D">
            <TrendLine
              series={[{ name: 'MTTR', data: mockTrend(14, 16, 4, 152), color: '#00FF88' }]}
              labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
              height={200}
              yFormatter={v => `${v}m`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="SEVERITY STACK" code="24H">
            {(() => {
              const data = mockMultiSeries(3, 24, 4, 2, 153);
              return (
                <StackedArea
                  series={[
                    { name: 'INFO', data: data[0], color: '#00D4FF' },
                    { name: 'WARN', data: data[1], color: '#FF8C00' },
                    { name: 'ALERT', data: data[2], color: '#FF4500' },
                  ]}
                  labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
                  height={200}
                />
              );
            })()}
          </ChartCard>
          <ChartCard title="ROOT CAUSE FLOW" code="SOURCE → IMPACT">
            <Sankey
              nodes={[
                { name: 'SENSOR' }, { name: 'BMS RULE' }, { name: 'IoT' }, { name: 'CCTV' },
                { name: 'HVAC' }, { name: 'SECURITY' }, { name: 'FIRE' }, { name: 'POWER' },
              ]}
              links={[
                { source: 'SENSOR', target: 'HVAC', value: 18 },
                { source: 'SENSOR', target: 'POWER', value: 6 },
                { source: 'BMS RULE', target: 'HVAC', value: 9 },
                { source: 'BMS RULE', target: 'FIRE', value: 4 },
                { source: 'IoT', target: 'HVAC', value: 8 },
                { source: 'IoT', target: 'POWER', value: 5 },
                { source: 'CCTV', target: 'SECURITY', value: 12 },
              ]}
              height={240}
            />
          </ChartCard>
        </>
      )}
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
