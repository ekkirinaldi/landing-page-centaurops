import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function IntelligenceReports() {
  return (
    <TopicScaffold
      title="REPORTS & BI"
      code="SCHEDULED REPORTS / EXPORTS / DASHBOARDS"
      kpis={[
        { label: 'Reports Ready', value: '7',            delta: 'Awaiting review',     deltaKind: 'neutral' },
        { label: 'Scheduled',     value: '14',           delta: 'Daily / weekly / monthly', deltaKind: 'neutral' },
        { label: 'Subscribers',   value: '48',           delta: 'Internal + tenant',   deltaKind: 'good' },
        { label: 'Avg. Gen Time', value: '8.2', unit: 's', delta: 'Last 30 days',      deltaKind: 'good' },
      ]}
      breakdownTitle="REPORT CATEGORIES"
      breakdown={[
        { label: 'EXECUTIVE SUMMARIES', pct: 28, color: 'cyan'  },
        { label: 'ENERGY & ESG',        pct: 22, color: 'cyan'  },
        { label: 'OPERATIONS',          pct: 18, color: 'green' },
        { label: 'TENANT REPORTS',      pct: 18, color: 'green' },
        { label: 'COMPLIANCE / AUDIT',  pct: 14, color: 'amber' },
      ]}
    />
  );
}
