import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function GovernanceESG() {
  const { kpis } = usePortfolioData();
  const dailyCO2 = (parseFloat(kpis.energyMWh) * 0.709).toFixed(1);

  return (
    <TopicScaffold
      title="ESG & SUSTAINABILITY"
      code="GRESB / LEED / NET-ZERO TRAJECTORY"
      kpis={[
        { label: 'ESG Score',     value: String(kpis.esg),                       delta: 'GRESB methodology',  deltaKind: 'good' },
        { label: 'CO₂ Today',     value: dailyCO2, unit: 'tCO₂',                 delta: 'Scope 2 estimate',   deltaKind: 'neutral' },
        { label: 'Energy Intensity', value: '152', unit: 'kWh/m²/yr',            delta: '−4% YoY',            deltaKind: 'good' },
        { label: 'Water Intensity',  value: '0.42', unit: 'kL/m²/yr',            delta: '−2% YoY',            deltaKind: 'good' },
      ]}
      breakdownTitle="ESG PILLAR SCORES"
      breakdown={[
        { label: 'ENERGY EFFICIENCY', pct: 82, color: 'green' },
        { label: 'WATER STEWARDSHIP', pct: 78, color: 'green' },
        { label: 'WASTE & MATERIALS', pct: 74, color: 'cyan'  },
        { label: 'SOCIAL & WELLBEING', pct: 80, color: 'green' },
        { label: 'GOVERNANCE & ETHICS', pct: 88, color: 'green' },
      ]}
    />
  );
}
