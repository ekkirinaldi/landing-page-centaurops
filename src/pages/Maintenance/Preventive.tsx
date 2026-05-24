import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function MaintenancePreventive() {
  return (
    <TopicScaffold
      title="PREVENTIVE MAINTENANCE"
      code="SCHEDULED PM / FREQUENCY-BASED TASKS"
      kpis={[
        { label: 'PM Compliance', value: '92', unit: '%', delta: 'Last 30 days',         deltaKind: 'good' },
        { label: 'Due This Week', value: '34',           delta: '6 cross-portfolio',     deltaKind: 'neutral' },
        { label: 'Overdue PMs',   value: '4',            delta: 'Escalation pending',    deltaKind: 'bad' },
        { label: 'Avg. Lead',     value: '2.4', unit: 'd', delta: 'Schedule → close',    deltaKind: 'good' },
      ]}
      breakdownTitle="UPCOMING PMS BY DOMAIN"
      breakdown={[
        { label: 'HVAC & MECHANICAL', pct: 42, color: 'cyan'  },
        { label: 'ELECTRICAL',        pct: 22, color: 'cyan'  },
        { label: 'PLUMBING',          pct: 14, color: 'green' },
        { label: 'FIRE & LIFE SAFETY',pct: 12, color: 'amber' },
        { label: 'VERTICAL TRANSPORT',pct: 10, color: 'amber' },
      ]}
    />
  );
}
