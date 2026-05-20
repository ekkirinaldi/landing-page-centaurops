import { Panel } from '@/components/ui/Panel';
import { KPI } from '@/components/ui/KPI';
import { Rail } from '@/components/ui/Rail';
import { Bar } from '@/components/ui/Bar';
import { EnergyAreaChart } from '@/components/charts/EnergyAreaChart';
import { EnergyByBuilding } from '@/components/charts/EnergyByBuilding';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { Live } from '@/components/ui/Live';

export default function Energy() {
  const { buildings, kpis, curve } = usePortfolioData();
  const dailyMWh = parseFloat(kpis.energyMWh);
  const energyCost = ((dailyMWh * 0.00162 * 1000) / 1_000_000).toFixed(2);
  const carbon = (dailyMWh * 0.709).toFixed(1);

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--co-text-primary)' }}>
          ENERGY & UTILITIES
        </span>
        <Live label="LIVE" />
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
        <KPI label="Current Load" value={(kpis.energyKW / 1000).toFixed(1)} unit="MW" delta={`${kpis.energyKW.toLocaleString()} kW`} deltaKind="neutral" />
        <KPI label="Daily Consumption" value={dailyMWh} unit="MWh" delta="Estimated 24h" deltaKind="neutral" />
        <KPI label="Carbon Intensity" value={carbon} unit="tCO₂" delta="Day estimate" deltaKind="neutral" />
        <KPI label="Est. Daily Cost" value={energyCost} unit="M IDR" delta="PLN tariff basis" deltaKind="neutral" />
      </div>

      {/* Demand chart */}
      <Panel title="24H DEMAND PROFILE" code="PORTFOLIO TOTAL" action={<Live />}>
        <EnergyAreaChart data={curve} height={220} />
      </Panel>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Panel title="ENERGY BY BUILDING" code="kW CURRENT">
          <EnergyByBuilding buildings={buildings} height={240} />
        </Panel>

        <Panel title="CONSUMPTION BREAKDOWN" code="ESTIMATED SPLIT">
          <Rail label="LOAD TYPE DISTRIBUTION" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {([
              { label: 'HVAC & MECHANICAL',  pct: 52, color: 'cyan' as const },
              { label: 'LIGHTING',           pct: 18, color: 'green' as const },
              { label: 'PLUG & EQUIPMENT',   pct: 17, color: 'cyan' as const },
              { label: 'VERTICAL TRANSPORT', pct: 8,  color: 'amber' as const },
              { label: 'OTHERS',             pct: 5,  color: 'amber' as const },
            ] as const).map(({ label, pct, color }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wide)', width: 140, flexShrink: 0 }}>
                  {label}
                </span>
                <div style={{ flex: 1 }}>
                  <Bar value={pct} color={color} showValue />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}
