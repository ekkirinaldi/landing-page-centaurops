import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function MaintenanceVendors() {
  return (
    <TopicScaffold
      title="VENDORS & CONTRACTS"
      code="SLA / CONTRACT VALUE / COMPLIANCE"
      kpis={[
        { label: 'Active Vendors', value: '12',             delta: '2 onboarding',         deltaKind: 'neutral' },
        { label: 'SLA Compliance', value: '88', unit: '%',  delta: '1 vendor at risk',     deltaKind: 'neutral' },
        { label: 'Contracts',      value: '24',             delta: '3 renewing ≤60d',      deltaKind: 'neutral' },
        { label: 'Spend YTD',      value: '8.4', unit: 'B IDR', delta: 'Within budget',    deltaKind: 'good' },
      ]}
      breakdownTitle="SPEND BY VENDOR SEGMENT"
      breakdown={[
        { label: 'MECHANICAL CONTRACTORS', pct: 38, color: 'cyan'  },
        { label: 'ELECTRICAL CONTRACTORS', pct: 22, color: 'cyan'  },
        { label: 'CLEANING & FACILITIES',  pct: 16, color: 'green' },
        { label: 'SECURITY',               pct: 14, color: 'green' },
        { label: 'CONSUMABLES SUPPLY',     pct: 10, color: 'amber' },
      ]}
    />
  );
}
