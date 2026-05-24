import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function PortfolioAssets() {
  return (
    <TopicScaffold
      title="ASSET REGISTRY"
      code="EQUIPMENT MASTER / LIFECYCLE / WARRANTIES"
      kpis={[
        { label: 'Total Assets',  value: '342',           delta: 'Critical + monitored',  deltaKind: 'neutral' },
        { label: 'Registry Coverage', value: '94', unit: '%', delta: 'Tagged & metered',  deltaKind: 'good' },
        { label: 'Warranty Active',  value: '128',        delta: '12 expiring ≤90d',      deltaKind: 'neutral' },
        { label: 'Avg. Age',       value: '6.2', unit: 'yrs', delta: 'Weighted by value',deltaKind: 'neutral' },
      ]}
      breakdownTitle="ASSET DISTRIBUTION BY CLASS"
      breakdown={[
        { label: 'HVAC EQUIPMENT',    pct: 32, color: 'cyan'  },
        { label: 'ELECTRICAL DIST.',  pct: 22, color: 'cyan'  },
        { label: 'VERTICAL TRANSPORT',pct: 14, color: 'green' },
        { label: 'PLUMBING & SANITARY', pct: 12, color: 'green' },
        { label: 'FIRE & LIFE SAFETY',pct: 10, color: 'amber' },
        { label: 'OTHERS',            pct: 10, color: 'amber' },
      ]}
    />
  );
}
