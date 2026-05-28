import { useNavigate } from 'react-router-dom';
import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { Panel } from '@/components/ui/Panel';
import { Badge } from '@/components/ui/Badge';
import { ChartCard } from '@/components/charts/ChartCard';
import { Donut } from '@/components/charts/Donut';
import { Histogram } from '@/components/charts/Histogram';
import { CalendarHeatmap } from '@/components/charts/CalendarHeatmap';
import { WaterfallChart } from '@/components/charts/WaterfallChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { mockCalendar, hasSpatialTwinMap } from '@/design-system/data';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { MapPin } from 'lucide-react';

const TYPE_KIND = { OFFICE: 'info', RETAIL: 'warn', HOTEL: 'neutral' } as const;

export default function PortfolioAssets() {
  const navigate = useNavigate();
  const { buildings } = usePortfolioData();
  const propertyDirectory = [...buildings]
    .filter(b => hasSpatialTwinMap(b.id))
    .sort((a, b) => a.name.localeCompare(b.name));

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
      panels={(
        <Panel title="PORTFOLIO PROPERTY DIRECTORY" code={`${propertyDirectory.length} BUILDINGS · SPATIAL TWIN LINKED`} glow>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 10 }}>
            {propertyDirectory.map(building => (
              <button
                key={building.id}
                type="button"
                id={`asset-property-${building.id}`}
                name={`asset-property-${building.id}`}
                onClick={() => navigate(`/overview/spatial-twin?building=${building.id}`)}
                style={{
                  textAlign: 'left',
                  background: 'var(--co-bg-elevated)',
                  border: '1px solid var(--co-border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: 12,
                  cursor: 'pointer',
                  transition: 'border-color 150ms, box-shadow 150ms',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--co-border-active)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-glow-sm)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--co-border-subtle)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'flex', gap: 6, marginBottom: 6, alignItems: 'center' }}>
                  <Badge kind={TYPE_KIND[building.type]} label={building.code} />
                  <Badge kind="neutral" label={building.type} />
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-cyan-400)' }}>
                    <MapPin size={10} /> VIEW ON MAP
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-md)', fontWeight: 600, color: 'var(--co-text-primary)', marginBottom: 2 }}>
                  {building.name}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', marginBottom: 8 }}>
                  {building.location} · {building.floors}F · {building.grossArea} m²
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                  {[
                    { label: 'OCC', value: `${building.live.occ}%` },
                    { label: 'ENERGY', value: `${(building.live.energy / 1000).toFixed(1)} MW` },
                    { label: 'ALERTS', value: String(building.live.alerts) },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ background: 'var(--co-bg-panel)', borderRadius: 'var(--radius-sm)', padding: '4px 6px' }}>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wide)' }}>{label}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--co-text-primary)' }}>{value}</div>
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </Panel>
      )}
      charts={(
        <>
          <ChartCard title="ASSET CATEGORIES" code="BY CLASS">
            <Donut
              data={[
                { name: 'HVAC', value: 109 },
                { name: 'ELEC', value: 75 },
                { name: 'TRANSPORT', value: 48 },
                { name: 'PLUMBING', value: 41 },
                { name: 'FIRE', value: 34 },
                { name: 'OTHER', value: 35 },
              ]}
              centerLabel="ASSETS"
              centerValue="342"
              height={200}
            />
          </ChartCard>
          <ChartCard title="AGE DISTRIBUTION" code="YEARS">
            <Histogram
              bins={[
                { label: '<2y',   count: 48 },
                { label: '2–5y',  count: 82 },
                { label: '5–10y', count: 110 },
                { label: '10–15y', count: 64 },
                { label: '>15y',  count: 38 },
              ]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="MAINTENANCE CALENDAR" code="EVENTS · 90D">
            <CalendarHeatmap
              data={mockCalendar(90, 241)}
              height={160}
            />
          </ChartCard>
          <ChartCard title="WARRANTY VALUE" code="$K BREAKDOWN">
            <WaterfallChart
              segments={[
                { label: 'HVAC',      delta: 420 },
                { label: 'ELEC',      delta: 280 },
                { label: 'TRANSPORT', delta: 190 },
                { label: 'PLUMBING',  delta: 140 },
                { label: 'FIRE',      delta: 95 },
                { label: 'EXPIRED',   delta: -185 },
              ]}
              unit="k"
              height={200}
            />
          </ChartCard>
          <ChartCard title="TOP ASSETS BY COST" code="REPLACEMENT $K">
            <RankedBar
              items={[
                { label: 'CHILLERS', value: 980, color: '#00D4FF' },
                { label: 'LIFTS', value: 640, color: '#00D4FF' },
                { label: 'AHU BANKS', value: 420, color: '#00FF88' },
                { label: 'SWITCHGEAR', value: 380, color: '#00FF88' },
                { label: 'COOLING TWR', value: 260, color: '#FF8C00' },
              ]}
              unit="k"
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
