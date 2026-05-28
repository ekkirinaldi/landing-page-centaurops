import { useState } from 'react';
import { Panel } from '@/components/ui/Panel';
import { KPI } from '@/components/ui/KPI';
import { Badge } from '@/components/ui/Badge';
import { Bar } from '@/components/ui/Bar';
import { Live } from '@/components/ui/Live';
import { Rail } from '@/components/ui/Rail';
import { useSpaceReader } from '@/hooks/useSpaceReader';
import { useSpaceReaderCalibration } from '@/hooks/useSpaceReaderCalibration';
import SpaceReaderRoom from './SpaceReaderRoom';
import SpaceReaderCalibrationWizard from './SpaceReaderCalibrationWizard';
import { ChartCard } from '@/components/charts/ChartCard';
import { TrendLine } from '@/components/charts/TrendLine';
import { Heatmap } from '@/components/charts/Heatmap';
import { RadarChart } from '@/components/charts/RadarChart';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { mockTrend, mockHeatmap } from '@/design-system/data';

const EXPECTED_NODES = ['rx_1', 'rx_2', 'rx_3', 'rx_4'];
const CALIBRATION_DURATION_S = 30;

export default function OperationsSpaceReader() {
  const { state, status } = useSpaceReader();
  const calibration = useSpaceReaderCalibration();
  const [wizardOpen, setWizardOpen] = useState(false);

  const scores = state?.scores ?? {};
  const activeNodes = state?.active_nodes ?? [];
  const streamingRx = state?.streaming_rx ?? EXPECTED_NODES.filter((n) => activeNodes.includes(n));
  const nodeStatus = state?.node_status ?? {};
  const presence = state?.presence ?? false;
  const position = state?.position ?? null;

  const calStatus = state?.calibration;
  const calPhase = calStatus?.state ?? 'idle';
  const calSessionId = calStatus?.session_id ?? null;
  const calRunning = ['starting', 'warming', 'running'].includes(calPhase);
  const calReady = calPhase === 'ready';
  const calError = calPhase === 'error' ? calStatus?.error ?? null : calibration.error;
  const calProgressPct = calStatus ? Math.round((calStatus.progress ?? 0) * 100) : 0;
  const calRemaining = calStatus
    ? Math.max(0, Math.round(calStatus.duration_s - calStatus.elapsed_s))
    : CALIBRATION_DURATION_S;

  const statusBadge =
    status === 'open' ? <Badge kind="ok" label="CONNECTED" /> :
    status === 'connecting' ? <Badge kind="wait" label="CONNECTING…" /> :
    <Badge kind="alert" label="OFFLINE" />;

  const calibrationBadge = calRunning
    ? <Badge kind="wait" label={`CALIBRATING ${calRemaining}s`} />
    : calReady
      ? <Badge kind="ok" label="CALIBRATED" />
      : calError
        ? <Badge kind="alert" label="CAL ERROR" />
        : <Badge kind="neutral" label="UNCALIBRATED" />;

  const handleOpenWizard = () => setWizardOpen(true);

  const backendReady = status === 'open' && activeNodes.length > 0;
  const wizardDisabled = status !== 'open';

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-xl)',
          fontWeight: 600,
          color: 'var(--co-text-primary)',
        }}>
          SPACE READER
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--co-text-muted)',
        }}>
          // ESP32 / WiFi CSI / PRESENCE MESH
        </span>
        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          {calibrationBadge}
          {statusBadge}
          <Badge kind="info" label="PREVIEW" />
          {status === 'open' && <Live />}
          <button
            id="space-reader-calibrate-btn"
            name="calibrate-wizard"
            type="button"
            onClick={handleOpenWizard}
            disabled={wizardDisabled}
            title={
              status !== 'open'
                ? 'Backend not connected'
                : 'Set room size, ESP distances, then calibrate empty room'
            }
            style={{
              marginLeft: 4,
              padding: '4px 10px',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              letterSpacing: 'var(--tracking-wider)',
              textTransform: 'uppercase',
              color: wizardDisabled ? 'var(--co-text-muted)' : 'var(--co-cyan-400)',
              background: wizardDisabled
                ? 'rgba(255,255,255,0.02)'
                : 'rgba(0,212,255,0.08)',
              border: `1px solid ${wizardDisabled ? 'var(--co-border-subtle)' : 'var(--co-border-default)'}`,
              borderRadius: 'var(--radius-sm)',
              cursor: wizardDisabled ? 'not-allowed' : 'pointer',
            }}
          >
            {calRunning ? 'CALIBRATING…' : 'CALIBRATION WIZARD'}
          </button>
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
        <KPI
          label="Presence"
          value={presence ? 'YES' : 'NO'}
          delta={presence ? 'Motion detected' : 'Room idle'}
          deltaKind={presence ? 'bad' : 'good'}
          animate={false}
        />
        <KPI
          label="Streaming RX"
          value={streamingRx.length}
          unit={`/ ${EXPECTED_NODES.length}`}
          delta={
            streamingRx.length === EXPECTED_NODES.length
              ? streamingRx.join(' · ')
              : streamingRx.length > 0
                ? `${streamingRx.join(' · ')} — missing: ${EXPECTED_NODES.filter((n) => !streamingRx.includes(n)).join(', ')}`
                : 'awaiting UDP'
          }
          deltaKind={streamingRx.length === EXPECTED_NODES.length ? 'good' : streamingRx.length > 0 ? 'neutral' : 'neutral'}
          animate={false}
        />
        <KPI
          label="Position X"
          value={position ? position[0].toFixed(2) : '—'}
          unit="m"
          delta={position ? 'centroid' : 'no estimate'}
          deltaKind="neutral"
          animate={false}
        />
        <KPI
          label="Position Y"
          value={position ? position[1].toFixed(2) : '—'}
          unit="m"
          delta={position ? 'centroid' : 'no estimate'}
          deltaKind="neutral"
          animate={false}
        />
      </div>

      <Panel title="PER-NODE MOTION" code="VARIANCE / 20-SAMPLE WINDOW">
        <Rail label="LIVE" />
        {calRunning && (
          <div style={{ marginTop: 6, marginBottom: 4 }}>
            <Bar value={calProgressPct} max={100} color="amber" showValue animate={false}
                 label={`BASELINE — ${calRemaining}s remaining`} />
          </div>
        )}
        {calError && !calRunning && (
          <div style={{
            marginTop: 6,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--co-red)',
          }}>
            CALIBRATION ERROR: {calError}
          </div>
        )}
        {status !== 'open' ? (
          <div style={{
            marginTop: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--co-text-muted)',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            AWAITING WEBSOCKET — backend not connected
          </div>
        ) : streamingRx.length === 0 ? (
          <div style={{
            marginTop: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--co-text-muted)',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            AWAITING UDP — no packets seen yet
          </div>
        ) : null}
        {status === 'open' && streamingRx.length > 0 && streamingRx.length < EXPECTED_NODES.length && (
          <div style={{
            marginTop: 8,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--co-amber)',
            lineHeight: 1.5,
          }}>
            Missing RX: {EXPECTED_NODES.filter((n) => !streamingRx.includes(n)).join(', ')}.
            Reflash with unique SR_NODE_ID and correct SR_MAC_IP.
            Check <code style={{ color: 'var(--co-cyan-400)' }}>/space-reader/debug/nodes</code>.
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          {EXPECTED_NODES.map((node) => {
            const score = scores[node] ?? 0;
            const meta = nodeStatus[node];
            const isStreaming = meta?.streaming ?? activeNodes.includes(node);
            const isStale = meta != null && !meta.streaming && meta.last_seen_s_ago != null;
            const pct = Math.min(100, Math.round((score / 1.5) * 100));
            const barValue = pct;
            const statusLabel = isStreaming
              ? 'STREAM'
              : isStale
                ? `STALE ${meta.last_seen_s_ago}s`
                : 'OFFLINE';
            const statusColor = isStreaming
              ? 'var(--co-cyan-400)'
              : isStale
                ? 'var(--co-amber)'
                : 'var(--co-text-muted)';
            return (
              <div key={node} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  flexShrink: 0,
                  background: statusColor,
                  boxShadow: isStreaming ? '0 0 6px rgba(0,212,255,0.5)' : 'none',
                }} />
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: statusColor,
                  letterSpacing: 'var(--tracking-wide)',
                  width: 44,
                  flexShrink: 0,
                }}>
                  {node.toUpperCase()}
                </span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  color: statusColor,
                  width: 72,
                  flexShrink: 0,
                }}>
                  {statusLabel}
                </span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: 'var(--co-text-secondary)',
                  width: 36,
                  flexShrink: 0,
                  textAlign: 'right',
                }}>
                  {score.toFixed(2)}
                </span>
                <div style={{ flex: 1 }}>
                  <Bar value={barValue} showValue color={isStreaming ? 'cyan' : undefined} animate={false} />
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel title="ROOM VIEW" code="3D / ORBIT / PRESENCE FIGURE">
        <SpaceReaderRoom
          scores={scores}
          position={position}
          presence={presence}
          roomWidth={calibration.geometry.room.width_m}
          roomDepth={calibration.geometry.room.depth_m}
          roomHeight={calibration.geometry.room.height_m}
          nodes={calibration.geometry.nodes}
        />
      </Panel>

      <Panel title="BACKEND CONNECTION" code="/space-reader/ws">
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--co-text-secondary)',
          lineHeight: 1.6,
        }}>
          Status: <strong style={{ color: 'var(--co-cyan-400)' }}>{status.toUpperCase()}</strong>
          {status === 'open' ? (
            <>
              <br />
              // {activeNodes.length} node(s) streaming via UDP :5566
            </>
          ) : (
            <>
              <br />
              Start the backend locally (recommended on Mac — Docker UDP is unreliable):
              <pre style={{
                marginTop: 8,
                padding: 10,
                background: 'var(--co-bg-elevated)',
                border: '1px solid var(--co-border-subtle)',
                borderRadius: 4,
                color: 'var(--co-text-primary)',
                overflowX: 'auto',
              }}>
{`cd services/space-reader/backend
source .venv/bin/activate
uvicorn server:app --host 0.0.0.0 --port 8000`}
              </pre>
            </>
          )}
        </div>
      </Panel>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 12 }}>
        <ChartCard title="OCCUPANCY TREND" code="1H ROLLING">
          <TrendLine
            animate={false}
            series={[{ name: 'occupants', data: mockTrend(60, 4, 1.4, 71), color: '#00D4FF' }]}
            labels={Array.from({ length: 60 }, (_, i) => `${i}m`)}
            height={200}
            showLegend={false}
          />
        </ChartCard>
        <ChartCard title="PRESENCE HEATMAP" code="HOUR × DAY">
          <Heatmap
            animate={false}
            matrix={mockHeatmap(7, 24, 73)}
            xLabels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
            yLabels={['MON','TUE','WED','THU','FRI','SAT','SUN']}
            height={220}
            valueLabel="presence"
          />
        </ChartCard>
        <ChartCard title="NODE HEALTH" code="RX SIGNAL">
          <RadarChart
            animate={false}
            indicators={[
              { name: 'RX_1', max: 100 },
              { name: 'RX_2', max: 100 },
              { name: 'RX_3', max: 100 },
              { name: 'RX_4', max: 100 },
            ]}
            series={[{ name: 'RSSI/SNR', value: EXPECTED_NODES.map((n, i) => (nodeStatus[n]?.streaming ? 78 + (i * 17 % 18) : 12)) }]}
            height={220}
          />
        </ChartCard>
        <ChartCard title="POSITION CLOUD" code="LAST 5MIN">
          <ScatterPlot
            animate={false}
            points={Array.from({ length: 36 }, (_, i) => ({
              x: 50 + Math.sin(i * 0.5) * 35 + (i % 7) * 1.2,
              y: 50 + Math.cos(i * 0.4) * 30 + (i % 5) * 1.1,
              size: 6 + (i % 4),
              label: `t-${36 - i}s`,
            }))}
            xLabel="X cm"
            yLabel="Y cm"
            height={220}
          />
        </ChartCard>
      </div>

      <SpaceReaderCalibrationWizard
        open={wizardOpen}
        onClose={() => setWizardOpen(false)}
        backendReady={backendReady}
        calPhase={calPhase}
        calSessionId={calSessionId}
        calProgressPct={calProgressPct}
        calRemaining={calRemaining}
        calError={calError}
        geometry={calibration.geometry}
        onSaveGeometry={calibration.saveGeometry}
        onStartBaseline={calibration.start}
      />
    </div>
  );
}
