import { TopicScaffold } from '@/components/layout/TopicScaffold';

export default function IntelligencePredictive() {
  return (
    <TopicScaffold
      title="PREDICTIVE ANALYTICS"
      code="LOAD / OCCUPANCY / FAULT FORECASTING"
      kpis={[
        { label: 'Forecast Accuracy', value: '94', unit: '%', delta: 'Energy load model',     deltaKind: 'good' },
        { label: 'Models Active',     value: '6',             delta: 'Tuned this quarter',    deltaKind: 'good' },
        { label: 'Anomalies Flagged', value: '12',            delta: 'Last 24 hours',         deltaKind: 'neutral' },
        { label: 'Horizon',           value: '72', unit: 'h', delta: 'Default forecast win.', deltaKind: 'neutral' },
      ]}
      breakdownTitle="MODEL CONFIDENCE BY DOMAIN"
      breakdown={[
        { label: 'ENERGY LOAD',          pct: 94, color: 'green' },
        { label: 'OCCUPANCY',            pct: 89, color: 'green' },
        { label: 'HVAC FAULT DETECTION', pct: 82, color: 'cyan'  },
        { label: 'WATER USAGE',          pct: 78, color: 'cyan'  },
        { label: 'TENANT CHURN',         pct: 71, color: 'amber' },
      ]}
    />
  );
}
