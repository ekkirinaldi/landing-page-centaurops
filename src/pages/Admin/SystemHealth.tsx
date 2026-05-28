import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { RadarChart } from '@/components/charts/RadarChart';
import { StackedArea } from '@/components/charts/StackedArea';
import { mockTrend, mockMultiSeries } from '@/design-system/data';

export default function AdminSystemHealth() {
  return (
    <TopicScaffold
      title="SYSTEM HEALTH"
      code="UPTIME / LATENCY / STORAGE / SERVICES"
      kpis={[
        { label: 'API Uptime',   value: '99.98', unit: '%', delta: 'Last 30 days',        deltaKind: 'good' },
        { label: 'p95 Latency',  value: '142',  unit: 'ms', delta: 'Across endpoints',    deltaKind: 'good' },
        { label: 'TSDB Storage', value: '64',   unit: '%',  delta: 'Time-series capacity', deltaKind: 'neutral' },
        { label: 'Background Jobs', value: '0',             delta: 'Failed (24h)',         deltaKind: 'good' },
      ]}
      breakdownTitle="SERVICE STATUS"
      breakdown={[
        { label: 'API GATEWAY',         pct: 100, color: 'green' },
        { label: 'TELEMETRY INGEST',    pct: 100, color: 'green' },
        { label: 'STREAM PROCESSOR',    pct: 100, color: 'green' },
        { label: 'NOTIFICATION SVC',    pct: 100, color: 'green' },
        { label: 'AGENT ORCHESTRATOR',  pct: 100, color: 'green' },
      ]}
      charts={(
        <>
          <ChartCard title="API LATENCY" code="p95 MS · 24H">
            <TrendLine
              series={[
                { name: 'p95', data: mockTrend(24, 142, 20, 211), color: '#00D4FF' },
                { name: 'p50', data: mockTrend(24, 68, 10, 212), color: '#00FF88' },
              ]}
              labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              height={200}
              yFormatter={v => `${v}ms`}
            />
          </ChartCard>
          <ChartCard title="STORAGE" code="TSDB CAPACITY">
            <GaugeChart
              value={64}
              max={100}
              label="USED"
              unit="%"
              thresholds={[[0.6, '#00FF88'], [0.8, '#00D4FF'], [0.95, '#FF8C00'], [1, '#FF4500']]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="SERVICE HEALTH" code="RADAR">
            <RadarChart
              indicators={[
                { name: 'API GW', max: 100 },
                { name: 'INGEST', max: 100 },
                { name: 'STREAM', max: 100 },
                { name: 'NOTIFY', max: 100 },
                { name: 'AGENTS', max: 100 },
              ]}
              series={[
                { name: 'Uptime %', value: [100, 100, 100, 100, 100] },
                { name: 'Latency SLA', value: [98, 96, 99, 97, 95], color: '#FF8C00' },
              ]}
              height={220}
            />
          </ChartCard>
          <ChartCard title="TSDB WRITE RATE" code="POINTS/SEC · 24H">
            <TrendLine
              series={[{ name: 'Writes', data: mockTrend(24, 4200, 300, 213), color: '#9B30FF' }]}
              labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              height={200}
              yFormatter={v => `${(v / 1000).toFixed(1)}k`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="JOB RUNS" code="STATUS · 7D">
            {(() => {
              const data = mockMultiSeries(3, 14, 8, 2, 214);
              return (
                <StackedArea
                  series={[
                    { name: 'SUCCESS', data: data[0], color: '#00FF88' },
                    { name: 'SKIPPED', data: data[1], color: '#00D4FF' },
                    { name: 'FAILED',  data: data[2].map(v => Math.round(v * 0.05)), color: '#FF4500' },
                  ]}
                  labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
                  height={200}
                />
              );
            })()}
          </ChartCard>
        </>
      )}
    />
  );
}
