import { Suspense, lazy } from 'react';
import { Panel } from '@/components/ui/Panel';
import { Rail } from '@/components/ui/Rail';
import { KPIGrid } from './KPIGrid';
import { CopilotBriefing } from './CopilotBriefing';
import { AnomalyList } from './AnomalyList';
import { WorkOrderVelocity } from '@/components/charts/WorkOrderVelocity';
import { ESGRings } from '@/components/charts/ESGRings';
import { EnergyByBuilding } from '@/components/charts/EnergyByBuilding';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Heatmap } from '@/components/charts/Heatmap';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend, mockHeatmap } from '@/design-system/data';

const SpatialPreview = lazy(() =>
  import('./SpatialPreview').then(m => ({ default: m.SpatialPreview }))
);

export default function CommandCenter() {
  const { buildings, kpis } = usePortfolioData();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 12, height: '100%', overflowY: 'auto', minHeight: 0 }}>
    <div style={{
      display: 'grid',
      gridTemplateColumns: '280px 1fr 296px',
      gap: 8,
      minHeight: 0,
    }}>
      {/* LEFT — KPIs + Energy ranking */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
        <KPIGrid kpis={kpis} />
        <Panel title="ENERGY INTENSITY" code="kW BY BUILDING">
          <EnergyByBuilding buildings={buildings} height={180} />
        </Panel>
      </div>

      {/* CENTER — Map preview (2-row height) + WO velocity + ESG */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden', minWidth: 0 }}>
        <Suspense fallback={
          <div style={{
            height: 440, background: 'var(--co-bg-panel)', border: '1px solid var(--co-border-default)',
            borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)',
          }}>
            SPATIAL TWIN // LOADING
          </div>
        }>
          <SpatialPreview height={440} />
        </Suspense>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, minWidth: 0 }}>
          <Panel title="WORK ORDER VELOCITY" code="14 DAYS">
            <WorkOrderVelocity height={140} />
          </Panel>

          <Panel title="ESG PROGRESS" code="VS. ANNUAL TARGETS">
            <Rail label="CARBON · WATER · WASTE" />
            <ESGRings carbon={72} water={68} waste={84} height={120} />
          </Panel>
        </div>
      </div>

      {/* RIGHT — Copilot + Anomalies */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
        <CopilotBriefing />
        <AnomalyList />
      </div>
    </div>

    {/* ANALYTICS ROW */}
    <Rail label="PORTFOLIO ANALYTICS" />
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 10 }}>
      <ChartCard title="ALERT TREND" code="7D PORTFOLIO">
        <TrendLine
          series={[{ name: 'Alerts', data: mockTrend(14, 5, 3, 251), color: '#FF8C00' }]}
          labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
          height={180}
          showLegend={false}
        />
      </ChartCard>
      <ChartCard title="NETWORK LOAD" code="HOUR × BUILDING">
        <Heatmap
          matrix={mockHeatmap(buildings.length > 6 ? 6 : buildings.length, 24, 252)}
          xLabels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
          yLabels={buildings.slice(0, 6).map(b => b.code)}
          height={200}
          valueLabel="kW"
        />
      </ChartCard>
      <ChartCard title="ESG TRAJECTORY" code="SCORE · 30D">
        <TrendLine
          series={[{ name: 'ESG Score', data: mockTrend(30, Number(kpis.esg), 2, 253), color: '#00FF88' }]}
          labels={Array.from({ length: 30 }, (_, i) => `D-${29 - i}`)}
          height={180}
          showLegend={false}
        />
      </ChartCard>
    </div>
    </div>
  );
}
