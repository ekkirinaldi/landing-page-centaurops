import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { Donut } from '@/components/charts/Donut';
import { RankedBar } from '@/components/charts/RankedBar';
import { Histogram } from '@/components/charts/Histogram';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function TenantsDirectory() {
  const { kpis, buildings } = usePortfolioData();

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
      charts={(
        <>
          <ChartCard title="SECTOR MIX" code="TENANTS BY INDUSTRY">
            <Donut
              data={[
                { name: 'FIN', value: 28 },
                { name: 'TECH', value: 22 },
                { name: 'PROF', value: 18 },
                { name: 'RETAIL', value: 16 },
                { name: 'OTHER', value: 16 },
              ]}
              centerLabel="TENANTS"
              centerValue={String(kpis.tenants)}
              height={200}
            />
          </ChartCard>
          <ChartCard title="LEASE EXPIRY" code="DAYS · TOP-N">
            <RankedBar
              items={buildings.slice(0, 8).map(b => ({
                label: b.code,
                value: b.live.leaseExpDays || 365,
                color: (b.live.leaseExpDays || 365) < 30 ? '#FF4500' : (b.live.leaseExpDays || 365) < 90 ? '#FF8C00' : '#00D4FF',
              }))}
              unit="d"
              height={220}
            />
          </ChartCard>
          <ChartCard title="TENURE DIST." code="YEARS">
            <Histogram
              bins={[
                { label: '<1y', count: 12 },
                { label: '1–3', count: 28 },
                { label: '3–5', count: 24 },
                { label: '5–10', count: 14 },
                { label: '>10', count: 6 },
              ]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="OCCUPANCY × TENANTS" code="BUILDING">
            <ScatterPlot
              points={buildings.map((b, i) => ({
                x: b.live.occ,
                y: b.live.tenants,
                size: 8 + (i % 4) * 2,
                label: b.code,
              }))}
              xLabel="OCC %"
              yLabel="Tenants"
              height={220}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
