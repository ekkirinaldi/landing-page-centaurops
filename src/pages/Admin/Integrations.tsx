import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function AdminIntegrations() {
  return (
    <TopicScaffold
      title="INTEGRATIONS"
      code="BMS / IoT / ERP / IDENTITY CONNECTORS"
      kpis={[
        { label: 'Active Connectors', value: '11',          delta: 'All healthy',         deltaKind: 'good' },
        { label: 'Data Points/sec',  value: '4.2', unit: 'k', delta: 'Live ingest',       deltaKind: 'neutral' },
        { label: 'Failed (24h)',     value: '0',            delta: 'No retries needed',   deltaKind: 'good' },
        { label: 'Queue Depth',      value: '128',          delta: 'Within SLA',          deltaKind: 'good' },
      ]}
      breakdownTitle="CONNECTORS BY TYPE"
      breakdown={[
        { label: 'BMS / BACnet',     pct: 36, color: 'cyan'  },
        { label: 'IoT (MQTT)',       pct: 22, color: 'cyan'  },
        { label: 'ERP / FINANCE',    pct: 14, color: 'green' },
        { label: 'IDENTITY (SSO)',   pct: 14, color: 'green' },
        { label: 'CMMS / WORK ORDER',pct: 14, color: 'amber' },
      ]}
    />
  );
}
