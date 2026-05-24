import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function OperationsWater() {
  const { kpis } = usePortfolioData();

  return (
    <TopicScaffold
      title="WATER & PLUMBING"
      code="DOMESTIC / COOLING TOWER / TREATMENT"
      kpis={[
        { label: 'Total Flow',      value: kpis.water.toLocaleString(), unit: 'kL/h', delta: 'Portfolio-wide',           deltaKind: 'neutral' },
        { label: 'Cooling Tower',   value: '4',                                       delta: 'All units in operation',   deltaKind: 'good' },
        { label: 'Recycled Water',  value: '18', unit: '%',                           delta: 'Greywater + rainwater',    deltaKind: 'good' },
        { label: 'Leak Alarms',     value: '0',                                       delta: 'Last 24h',                 deltaKind: 'good' },
      ]}
      breakdownTitle="CONSUMPTION BY USE"
      breakdown={[
        { label: 'COOLING TOWER MAKE-UP', pct: 38, color: 'cyan'  },
        { label: 'DOMESTIC SUPPLY',       pct: 32, color: 'cyan'  },
        { label: 'LANDSCAPING / IRRIG.',  pct: 14, color: 'green' },
        { label: 'FIRE / EMERGENCY',      pct: 9,  color: 'amber' },
        { label: 'OTHERS',                pct: 7,  color: 'amber' },
      ]}
    />
  );
}
