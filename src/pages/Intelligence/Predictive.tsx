import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { RadarChart } from '@/components/charts/RadarChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { mockTrend } from '@/design-system/data';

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
      charts={(
        <>
          <ChartCard title="ACCURACY" code="% · 14D">
            <TrendLine
              series={[
                { name: 'Energy', data: mockTrend(14, 93, 2, 141), color: '#00FF88' },
                { name: 'Occupancy', data: mockTrend(14, 87, 3, 142), color: '#00D4FF' },
              ]}
              labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
              height={200}
              yFormatter={v => `${v}%`}
            />
          </ChartCard>
          <ChartCard title="MODEL CONFIDENCE" code="DOMAIN RADAR">
            <RadarChart
              indicators={[
                { name: 'ENERGY', max: 100 },
                { name: 'OCCUPANCY', max: 100 },
                { name: 'HVAC', max: 100 },
                { name: 'WATER', max: 100 },
                { name: 'CHURN', max: 100 },
              ]}
              series={[
                { name: 'Current', value: [94, 89, 82, 78, 71] },
                { name: 'Target', value: [95, 92, 90, 85, 80], color: '#FF8C00' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="ANOMALIES" code="24H FLAGGED">
            <TrendLine
              series={[{ name: 'Flagged', data: mockTrend(24, 1.2, 1.2, 143), color: '#FF8C00' }]}
              labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              height={200}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="DOMAIN TOP-N" code="ANOMALIES 7D">
            <RankedBar
              items={[
                { label: 'HVAC FAULT', value: 28, color: '#FF8C00' },
                { label: 'ENERGY SPIKE', value: 22, color: '#00D4FF' },
                { label: 'OCCUPANCY DRIFT', value: 18, color: '#00D4FF' },
                { label: 'WATER LEAK', value: 9, color: '#00FF88' },
                { label: 'TENANT CHURN', value: 4, color: '#00FF88' },
              ]}
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
