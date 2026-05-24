import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function OperationsElectrical() {
  const { kpis } = usePortfolioData();

  return (
    <TopicScaffold
      title="ELECTRICAL"
      code="MSB / SUB-DIST / DG / UPS"
      kpis={[
        { label: 'Live Load',       value: (kpis.energyKW / 1000).toFixed(1), unit: 'MW', delta: `${kpis.energyKW.toLocaleString()} kW`, deltaKind: 'neutral' },
        { label: 'Active Panels',   value: '14',                                  delta: 'All MSBs online',            deltaKind: 'good' },
        { label: 'DG Standby',      value: '6 / 6',                               delta: 'Auto-test passed 14:00',     deltaKind: 'good' },
        { label: 'Power Factor',    value: '0.96',                                delta: 'Above utility threshold',    deltaKind: 'good' },
      ]}
      breakdownTitle="LOAD BY DISTRIBUTION TIER"
      breakdown={[
        { label: 'MAIN DISTRIBUTION', pct: 42, color: 'cyan'  },
        { label: 'SUB-DISTRIBUTION',  pct: 31, color: 'cyan'  },
        { label: 'LIGHTING PANELS',   pct: 14, color: 'green' },
        { label: 'EMERGENCY / UPS',   pct: 8,  color: 'amber' },
        { label: 'EV CHARGING',       pct: 5,  color: 'green' },
      ]}
    />
  );
}
