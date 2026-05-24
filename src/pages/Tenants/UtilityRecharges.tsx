import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function TenantsUtilityRecharges() {
  return (
    <TopicScaffold
      title="UTILITY RECHARGES"
      code="METERING / BILLING / PASS-THROUGH"
      kpis={[
        { label: 'Cycle Billed',  value: '142', unit: 'M IDR', delta: 'Current period',       deltaKind: 'neutral' },
        { label: 'Collections',   value: '96', unit: '%',     delta: '4% in dispute',         deltaKind: 'neutral' },
        { label: 'Sub-Meters',    value: '618',                delta: 'Across portfolio',     deltaKind: 'neutral' },
        { label: 'Anomalies',     value: '3',                  delta: 'Flagged for review',   deltaKind: 'bad' },
      ]}
      breakdownTitle="RECHARGE COMPOSITION"
      breakdown={[
        { label: 'ELECTRICITY (kWh)',  pct: 62, color: 'cyan'  },
        { label: 'WATER (kL)',         pct: 18, color: 'cyan'  },
        { label: 'GAS',                pct: 8,  color: 'green' },
        { label: 'COOLING (RTH)',      pct: 8,  color: 'amber' },
        { label: 'OTHERS',             pct: 4,  color: 'amber' },
      ]}
    />
  );
}
