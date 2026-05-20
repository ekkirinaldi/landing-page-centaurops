import { KPI } from '@/components/ui/KPI';
import type { PortfolioKPIs } from '@/design-system/data';

interface KPIGridProps {
  kpis: PortfolioKPIs;
}

export function KPIGrid({ kpis }: KPIGridProps) {
  const energyCost = ((kpis.energyKW * 24 * 0.00162) / 1_000_000).toFixed(2);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
      <KPI
        label="Portfolio Energy" value={(kpis.energyKW / 1000).toFixed(1)} unit="MW"
        delta="−3.2% vs yesterday" deltaKind="good"
        sparkData={[22,24,25,23,26,28,27,26,25,27,26]}
      />
      <KPI
        label="Energy Cost MTD" value={energyCost} unit="M IDR"
        delta="+1.1% vs budget" deltaKind="bad"
      />
      <KPI
        label="Carbon MTD" value={(kpis.energyKW * 24 * 0.000709 / 1000).toFixed(1)} unit="tCO₂e"
        delta="−2.8% vs last month" deltaKind="good"
      />
      <KPI
        label="Active Alarms" value={kpis.alerts} unit=""
        delta={kpis.alerts > 3 ? 'CRITICAL' : kpis.alerts > 0 ? 'REVIEW' : 'CLEAR'}
        deltaKind={kpis.alerts > 3 ? 'bad' : kpis.alerts > 0 ? 'neutral' : 'good'}
        glow={kpis.alerts > 3}
      />
      <KPI
        label="Open Work Orders" value={kpis.wo} unit=""
        delta={`${Math.round(kpis.wo * 0.15)} P1 critical`} deltaKind="bad"
      />
      <KPI
        label="Avg Occupancy" value={kpis.occPct} unit="%"
        delta={`${kpis.grossArea.toLocaleString()} m² portfolio`} deltaKind="neutral"
      />
      <KPI
        label="Tenant Satisfaction" value="87" unit="/100"
        delta="+2 pts vs last quarter" deltaKind="good"
      />
      <KPI
        label="Asset Health Index" value="94" unit="/100"
        delta="Composite · 8 buildings" deltaKind="good"
        glow
      />
    </div>
  );
}
