import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function PortfolioFloors() {
  const { buildings } = usePortfolioData();
  const totalFloors = buildings.reduce((s, b) => s + b.floors, 0);
  const flaggedFloors = buildings.reduce((s, b) => s + (b.floorAlerts?.length ?? 0), 0);

  return (
    <TopicScaffold
      title="FLOORS & SPACES"
      code="PER-BUILDING STACK + SPACE INVENTORY"
      kpis={[
        { label: 'Total Floors',  value: String(totalFloors),  delta: `${buildings.length} buildings`, deltaKind: 'neutral' },
        { label: 'Flagged',       value: String(flaggedFloors), delta: 'Floor-level alerts',          deltaKind: flaggedFloors > 0 ? 'bad' : 'good' },
        { label: 'Avg. Occupancy', value: '87', unit: '%',     delta: 'Workspace utilization',       deltaKind: 'neutral' },
        { label: 'Common Areas',  value: '46',                 delta: 'Lobbies + amenity floors',    deltaKind: 'neutral' },
      ]}
      breakdownTitle="FLOOR TYPES"
      breakdown={[
        { label: 'TENANT OFFICE',     pct: 62, color: 'cyan'  },
        { label: 'RETAIL / F&B',      pct: 14, color: 'cyan'  },
        { label: 'AMENITY / COMMON',  pct: 10, color: 'green' },
        { label: 'PLANT / MECHANICAL',pct: 9,  color: 'amber' },
        { label: 'PARKING',           pct: 5,  color: 'amber' },
      ]}
    />
  );
}
