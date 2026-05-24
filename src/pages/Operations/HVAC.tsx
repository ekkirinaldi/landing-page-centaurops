import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { usePortfolioData } from '@/hooks/usePortfolioData';

export default function OperationsHVAC() {
  const { buildings } = usePortfolioData();
  const hvacAlerts = buildings.reduce((s, b) => s + (b.floorAlerts?.filter(a => a.kind === 'hvac').length ?? 0), 0);
  const chillerLoad = Math.round((buildings.reduce((s, b) => s + b.live.energy, 0) * 0.52) / 1000);

  return (
    <TopicScaffold
      title="HVAC & MECHANICAL"
      code="CHILLERS / AHU / FCU / VENTILATION"
      kpis={[
        { label: 'Chiller Load',  value: String(chillerLoad), unit: 'MW',  delta: '52% of total demand',     deltaKind: 'neutral' },
        { label: 'AHU Online',    value: '38 / 42',                          delta: '4 in maintenance',       deltaKind: 'neutral' },
        { label: 'HVAC Alerts',   value: String(hvacAlerts),                 delta: hvacAlerts > 0 ? 'Review required' : 'Nominal', deltaKind: hvacAlerts > 0 ? 'bad' : 'good' },
        { label: 'IAQ Index',     value: '94', unit: '/ 100',                delta: 'Last 1h average',        deltaKind: 'good' },
      ]}
      breakdownTitle="LOAD BY EQUIPMENT GROUP"
      breakdown={[
        { label: 'CENTRAL CHILLERS', pct: 48, color: 'cyan'  },
        { label: 'AIR HANDLING',     pct: 28, color: 'cyan'  },
        { label: 'FAN-COIL UNITS',   pct: 14, color: 'green' },
        { label: 'EXHAUST / OAU',    pct: 7,  color: 'amber' },
        { label: 'OTHERS',           pct: 3,  color: 'amber' },
      ]}
    />
  );
}
