import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function MaintenanceInventory() {
  return (
    <TopicScaffold
      title="INVENTORY & SPARES"
      code="STOREROOM / CONSUMABLES / CRITICAL SPARES"
      kpis={[
        { label: 'SKUs Tracked',     value: '1,284',           delta: 'Across 4 storerooms',  deltaKind: 'neutral' },
        { label: 'Low-Stock Items',  value: '4',               delta: 'Below reorder point',  deltaKind: 'bad' },
        { label: 'Stock Value',      value: '420', unit: 'M IDR', delta: 'Current carry',     deltaKind: 'neutral' },
        { label: 'Turnover',         value: '4.2', unit: 'x/yr', delta: 'Last 12 months',     deltaKind: 'good' },
      ]}
      breakdownTitle="STOCK BY CATEGORY"
      breakdown={[
        { label: 'HVAC SPARES',           pct: 36, color: 'cyan'  },
        { label: 'ELECTRICAL COMPONENTS', pct: 24, color: 'cyan'  },
        { label: 'PLUMBING / SANITARY',   pct: 16, color: 'green' },
        { label: 'CONSUMABLES',           pct: 14, color: 'amber' },
        { label: 'FILTERS / MEDIA',       pct: 10, color: 'amber' },
      ]}
    />
  );
}
