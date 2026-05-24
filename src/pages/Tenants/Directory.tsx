import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function TenantsDirectory() {
  const { kpis } = usePortfolioData();

  return (
    <TopicScaffold
      title="TENANT DIRECTORY"
      code="TENANT ROSTER / CONTACTS / CONTRACTS"
      kpis={[
        { label: 'Total Tenants',  value: String(kpis.tenants), delta: 'Active across portfolio', deltaKind: 'neutral' },
        { label: 'New This Quarter', value: '8',                delta: 'Onboarding complete',    deltaKind: 'good' },
        { label: 'Expiring ≤30d',  value: String(kpis.expSoon), delta: kpis.expSoon > 0 ? 'Outreach in progress' : 'None', deltaKind: kpis.expSoon > 0 ? 'bad' : 'good' },
        { label: 'Avg. Tenure',    value: '3.4', unit: 'yrs',   delta: 'Portfolio average',      deltaKind: 'neutral' },
      ]}
      breakdownTitle="TENANTS BY SECTOR"
      breakdown={[
        { label: 'FINANCIAL SERVICES', pct: 28, color: 'cyan'  },
        { label: 'TECHNOLOGY',         pct: 22, color: 'cyan'  },
        { label: 'PROFESSIONAL SERV.', pct: 18, color: 'green' },
        { label: 'RETAIL & F&B',       pct: 16, color: 'amber' },
        { label: 'OTHERS',             pct: 16, color: 'amber' },
      ]}
    />
  );
}
