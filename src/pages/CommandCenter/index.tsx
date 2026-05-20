import { Suspense, lazy } from 'react';
import { Panel } from '@/components/ui/Panel';
import { Rail } from '@/components/ui/Rail';
import { KPIGrid } from './KPIGrid';
import { CopilotBriefing } from './CopilotBriefing';
import { AnomalyList } from './AnomalyList';
import { WorkOrderVelocity } from '@/components/charts/WorkOrderVelocity';
import { ESGRings } from '@/components/charts/ESGRings';
import { EnergyByBuilding } from '@/components/charts/EnergyByBuilding';
import { usePortfolioData } from '@/hooks/usePortfolioData';

const SpatialPreview = lazy(() =>
  import('./SpatialPreview').then(m => ({ default: m.SpatialPreview }))
);

export default function CommandCenter() {
  const { buildings, kpis } = usePortfolioData();

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '280px 1fr 296px',
      gap: 8,
      padding: 12,
      height: '100%',
      minHeight: 0,
    }}>
      {/* LEFT — KPIs + Energy ranking */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
        <KPIGrid kpis={kpis} />
        <Panel title="ENERGY INTENSITY" code="kW BY BUILDING">
          <EnergyByBuilding buildings={buildings} height={180} />
        </Panel>
      </div>

      {/* CENTER — Map preview + WO velocity + ESG */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden', minWidth: 0 }}>
        <Suspense fallback={
          <div style={{
            height: 220, background: 'var(--co-bg-panel)', border: '1px solid var(--co-border-default)',
            borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)',
          }}>
            SPATIAL TWIN // LOADING
          </div>
        }>
          <SpatialPreview />
        </Suspense>

        <Panel title="WORK ORDER VELOCITY" code="14 DAYS">
          <WorkOrderVelocity height={140} />
        </Panel>

        <Panel title="ESG PROGRESS" code="VS. ANNUAL TARGETS">
          <Rail label="CARBON · WATER · WASTE" />
          <ESGRings carbon={72} water={68} waste={84} height={120} />
        </Panel>
      </div>

      {/* RIGHT — Copilot + Anomalies */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
        <CopilotBriefing />
        <AnomalyList />
      </div>
    </div>
  );
}
