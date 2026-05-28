import { Panel } from '@/components/ui/Panel';
import { KPI } from '@/components/ui/KPI';
import { Rail } from '@/components/ui/Rail';
import { Bar } from '@/components/ui/Bar';
import { EnergyAreaChart } from '@/components/charts/EnergyAreaChart';
import { EnergyByBuilding } from '@/components/charts/EnergyByBuilding';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { StackedArea } from '@/components/charts/StackedArea';
import { Donut } from '@/components/charts/Donut';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { WaterfallChart } from '@/components/charts/WaterfallChart';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { mockTrend, mockMultiSeries } from '@/design-system/data';
import { Live } from '@/components/ui/Live';

export default function Energy() {
  const { buildings, kpis, curve } = usePortfolioData();
  const dailyMWh = parseFloat(kpis.energyMWh);
  const energyCost = ((dailyMWh * 0.00162 * 1000) / 1_000_000).toFixed(2);
  const carbon = (dailyMWh * 0.709).toFixed(1);
  const days7 = Array.from({ length: 7 }, (_, i) => `D-${6 - i}`);
  const carbonTrend = mockTrend(7, parseFloat(carbon), 4, 91);
  const peakBase = mockMultiSeries(2, 24, 12, 4, 102);
  const sourceMix = [
    { name: 'PLN GRID', value: 64 },
    { name: 'DG STANDBY', value: 8 },
    { name: 'SOLAR PV', value: 14 },
    { name: 'STORAGE', value: 6 },
    { name: 'COGEN', value: 8 },
  ];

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

      {/* Analytics grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 12 }}>
        <ChartCard title="CARBON TREND" code="tCO₂ · 7D">
          <TrendLine
            series={[{ name: 'tCO₂', data: carbonTrend, color: '#00FF88' }]}
            labels={days7}
            height={180}
            yFormatter={v => `${v}t`}
            showLegend={false}
          />
        </ChartCard>
        <ChartCard title="COST WATERFALL" code="DAILY · M IDR">
          <WaterfallChart
            segments={[
              { label: 'HVAC',     delta: 18 },
              { label: 'LIGHT',    delta: 7 },
              { label: 'PLUG',     delta: 6 },
              { label: 'LIFT',     delta: 3 },
              { label: 'TARIFF Δ', delta: -4 },
              { label: 'SOLAR',    delta: -3 },
            ]}
            unit=""
            height={200}
          />
        </ChartCard>
        <ChartCard title="PEAK VS BASE LOAD" code="24H STACK">
          <StackedArea
            series={[
              { name: 'BASE', data: peakBase[0], color: '#00D4FF' },
              { name: 'PEAK', data: peakBase[1], color: '#FF8C00' },
            ]}
            labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
            height={200}
            yFormatter={v => `${v}MW`}
          />
        </ChartCard>
        <ChartCard title="SOURCE MIX" code="PORTFOLIO BLEND">
          <Donut data={sourceMix} centerLabel="GRID %" centerValue="64" height={200} />
        </ChartCard>
        <ChartCard title="TARIFF WINDOW" code="OFF-PEAK USAGE">
          <GaugeChart value={62} max={100} label="OFF-PEAK %" unit="%" height={200} />
        </ChartCard>
      </div>
    </div>
  );
}
