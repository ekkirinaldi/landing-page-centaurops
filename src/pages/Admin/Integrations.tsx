import { TopicScaffold } from '@/components/layout/TopicScaffold';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { GaugeChart } from '@/components/charts/GaugeChart';
import { RankedBar } from '@/components/charts/RankedBar';
import { mockTrend } from '@/design-system/data';

export default function AdminIntegrations() {
  return (
    <TopicScaffold
      title="INTEGRATIONS"
      code="BMS / IoT / ERP / IDENTITY CONNECTORS"
      kpis={[
        { label: 'Active Connectors', value: '11',          delta: 'All healthy',         deltaKind: 'good' },
        { label: 'Data Points/sec',  value: '4.2', unit: 'k', delta: 'Live ingest',       deltaKind: 'neutral' },
        { label: 'Failed (24h)',     value: '0',            delta: 'No retries needed',   deltaKind: 'good' },
        { label: 'Queue Depth',      value: '128',          delta: 'Within SLA',          deltaKind: 'good' },
      ]}
      breakdownTitle="CONNECTORS BY TYPE"
      breakdown={[
        { label: 'BMS / BACnet',     pct: 36, color: 'cyan'  },
        { label: 'IoT (MQTT)',       pct: 22, color: 'cyan'  },
        { label: 'ERP / FINANCE',    pct: 14, color: 'green' },
        { label: 'IDENTITY (SSO)',   pct: 14, color: 'green' },
        { label: 'CMMS / WORK ORDER',pct: 14, color: 'amber' },
      ]}
      charts={(
        <>
          <ChartCard title="DATA POINTS/SEC" code="INGEST · 24H">
            <TrendLine
              series={[{ name: 'pts/s', data: mockTrend(24, 4200, 400, 201), color: '#00D4FF' }]}
              labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              height={200}
              yFormatter={v => `${(v / 1000).toFixed(1)}k`}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="CONNECTOR MIX" code="ACTIVE">
            <Donut
              data={[
                { name: 'BMS/BACnet', value: 4 },
                { name: 'IoT MQTT', value: 3 },
                { name: 'ERP', value: 1 },
                { name: 'SSO', value: 1 },
                { name: 'CMMS', value: 2 },
              ]}
              centerLabel="CONNECTORS"
              centerValue="11"
              height={200}
            />
          </ChartCard>
          <ChartCard title="ERROR RATE" code="ERRORS/H · 7D">
            <TrendLine
              series={[{ name: 'Errors', data: mockTrend(14, 0.4, 0.4, 202), color: '#FF8C00' }]}
              labels={Array.from({ length: 14 }, (_, i) => `D-${13 - i}`)}
              height={200}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="QUEUE DEPTH" code="MESSAGES BACKLOG">
            <GaugeChart
              value={128}
              max={1000}
              label="QUEUE"
              unit=" msg"
              thresholds={[[0.5, '#00FF88'], [0.8, '#00D4FF'], [1, '#FF8C00']]}
              height={200}
            />
          </ChartCard>
          <ChartCard title="THROUGHPUT" code="MSG/MIN · CONNECTOR">
            <RankedBar
              items={[
                { label: 'BACnet-01', value: 1840, color: '#00D4FF' },
                { label: 'MQTT-HUB', value: 1420, color: '#00D4FF' },
                { label: 'BACnet-02', value: 960, color: '#00FF88' },
                { label: 'ERP-SYNC', value: 280, color: '#00FF88' },
                { label: 'CMMS', value: 140, color: '#FF8C00' },
              ]}
              unit=" msg/m"
              height={200}
            />
          </ChartCard>
        </>
      )}
    />
  );
}
