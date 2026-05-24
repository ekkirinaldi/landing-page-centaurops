import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function AdminSystemHealth() {
  return (
    <TopicScaffold
      title="SYSTEM HEALTH"
      code="UPTIME / LATENCY / STORAGE / SERVICES"
      kpis={[
        { label: 'API Uptime',   value: '99.98', unit: '%', delta: 'Last 30 days',        deltaKind: 'good' },
        { label: 'p95 Latency',  value: '142',  unit: 'ms', delta: 'Across endpoints',    deltaKind: 'good' },
        { label: 'TSDB Storage', value: '64',   unit: '%',  delta: 'Time-series capacity', deltaKind: 'neutral' },
        { label: 'Background Jobs', value: '0',             delta: 'Failed (24h)',         deltaKind: 'good' },
      ]}
      breakdownTitle="SERVICE STATUS"
      breakdown={[
        { label: 'API GATEWAY',         pct: 100, color: 'green' },
        { label: 'TELEMETRY INGEST',    pct: 100, color: 'green' },
        { label: 'STREAM PROCESSOR',    pct: 100, color: 'green' },
        { label: 'NOTIFICATION SVC',    pct: 100, color: 'green' },
        { label: 'AGENT ORCHESTRATOR',  pct: 100, color: 'green' },
      ]}
    />
  );
}
