import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function TenantsServiceRequests() {
  return (
    <TopicScaffold
      title="SERVICE REQUESTS"
      code="TENANT-RAISED TICKETS / SLA"
      kpis={[
        { label: 'Open Tickets',  value: '23',           delta: '8 awaiting triage',     deltaKind: 'neutral' },
        { label: 'SLA Adherence', value: '91', unit: '%', delta: 'Last 30 days',         deltaKind: 'good' },
        { label: 'Avg. Response', value: '38', unit: 'min', delta: 'First touch',        deltaKind: 'good' },
        { label: 'CSAT Score',    value: '4.6', unit: '/ 5', delta: 'Post-resolution',   deltaKind: 'good' },
      ]}
      breakdownTitle="REQUESTS BY CATEGORY"
      breakdown={[
        { label: 'HVAC COMFORT',        pct: 34, color: 'cyan'  },
        { label: 'ACCESS & SECURITY',   pct: 22, color: 'cyan'  },
        { label: 'CLEANING & FACILITIES', pct: 18, color: 'green' },
        { label: 'IT / CONNECTIVITY',   pct: 14, color: 'amber' },
        { label: 'OTHERS',              pct: 12, color: 'amber' },
      ]}
    />
  );
}
