import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Badge } from '@/components/ui/Badge';
import { Bar } from '@/components/ui/Bar';
import type { CalibrationPhase } from '@/hooks/useSpaceReader';
import {
  distancesFromRoom,
  type RoomGeometryPayload,
} from '@/hooks/useSpaceReaderCalibration';

interface Props {
  open: boolean;
  onClose: () => void;
  backendReady: boolean;
  calPhase: CalibrationPhase;
  calSessionId: string | null;
  calProgressPct: number;
  calRemaining: number;
  calError: string | null;
  geometry: RoomGeometryPayload;
  onSaveGeometry: (payload: RoomGeometryPayload) => Promise<unknown>;
  onStartBaseline: (durationS: number) => Promise<string | null>;
}

const STEPS = ['ROOM SIZE', 'ESP DISTANCES', 'EMPTY ROOM'] as const;
const BASELINE_S = 30;

const labelStyle: CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-xs)',
  letterSpacing: 'var(--tracking-wider)',
  color: 'var(--co-text-muted)',
  textTransform: 'uppercase',
  display: 'block',
  marginBottom: 4,
};

const inputStyle: CSSProperties = {
  width: '100%',
  padding: '8px 10px',
  background: 'var(--co-bg-elevated)',
  border: '1px solid var(--co-border-subtle)',
  borderRadius: 4,
  color: 'var(--co-text-primary)',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-sm)',
};

function num(v: string, fallback: number): number {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

export default function SpaceReaderCalibrationWizard({
  open,
  onClose,
  backendReady,
  calPhase,
  calSessionId,
  calProgressPct,
  calRemaining,
  calError,
  geometry,
  onSaveGeometry,
  onStartBaseline,
}: Props) {
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [startError, setStartError] = useState<string | null>(null);
  const [pendingSessionId, setPendingSessionId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  const [widthM, setWidthM] = useState(String(geometry.room.width_m));
  const [depthM, setDepthM] = useState(String(geometry.room.depth_m));
  const [heightM, setHeightM] = useState(String(geometry.room.height_m));
  const [insetM, setInsetM] = useState(String(geometry.room.wall_inset_m));
  const [sensorH, setSensorH] = useState(String(geometry.room.sensor_height_m));

  const [d12, setD12] = useState(String(geometry.distances_m.rx_1_rx_2));
  const [d23, setD23] = useState(String(geometry.distances_m.rx_2_rx_3));
  const [d34, setD34] = useState(String(geometry.distances_m.rx_3_rx_4));
  const [d41, setD41] = useState(String(geometry.distances_m.rx_4_rx_1));

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setSaveError(null);
    setStartError(null);
    setPendingSessionId(null);
    setStarting(false);
    setWidthM(String(geometry.room.width_m));
    setDepthM(String(geometry.room.depth_m));
    setHeightM(String(geometry.room.height_m));
    setInsetM(String(geometry.room.wall_inset_m));
    setSensorH(String(geometry.room.sensor_height_m));
    setD12(String(geometry.distances_m.rx_1_rx_2));
    setD23(String(geometry.distances_m.rx_2_rx_3));
    setD34(String(geometry.distances_m.rx_3_rx_4));
    setD41(String(geometry.distances_m.rx_4_rx_1));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const mine = !!pendingSessionId && pendingSessionId === calSessionId;
  const calInProgress =
    starting || (mine && ['starting', 'warming', 'running'].includes(calPhase));
  const calCompleteForSession = mine && calPhase === 'ready';
  const calFailedForSession = mine && calPhase === 'error';

  const autoDistances = useMemo(
    () => distancesFromRoom(num(widthM, 4), num(depthM, 4), num(insetM, 0)),
    [widthM, depthM, insetM],
  );

  const applyAutoDistances = () => {
    setD12(String(autoDistances.rx_1_rx_2));
    setD23(String(autoDistances.rx_2_rx_3));
    setD34(String(autoDistances.rx_3_rx_4));
    setD41(String(autoDistances.rx_4_rx_1));
  };

  const buildPayload = (): RoomGeometryPayload => {
    const height_m = num(heightM, 2.5);
    const sensor_height_m = Math.min(num(sensorH, 1.5), height_m * 0.95);
    return {
    room: {
      width_m: num(widthM, 4),
      depth_m: num(depthM, 4),
      height_m,
      wall_inset_m: num(insetM, 0),
      sensor_height_m,
    },
    distances_m: {
      rx_1_rx_2: num(d12, autoDistances.rx_1_rx_2),
      rx_2_rx_3: num(d23, autoDistances.rx_2_rx_3),
      rx_3_rx_4: num(d34, autoDistances.rx_3_rx_4),
      rx_4_rx_1: num(d41, autoDistances.rx_4_rx_1),
    },
    nodes: geometry.nodes,
  };
  };

  const handleNextFromRoom = () => {
    applyAutoDistances();
    setStep(1);
  };

  const handleSaveAndNext = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      await onSaveGeometry(buildPayload());
      setStep(2);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to save geometry');
    } finally {
      setSaving(false);
    }
  };

  const handleStartBaseline = async () => {
    setStartError(null);
    setPendingSessionId(null);
    setStarting(true);
    try {
      const sessionId = await onStartBaseline(BASELINE_S);
      if (sessionId) {
        setPendingSessionId(sessionId);
      } else {
        setStartError(calError ?? 'failed to start calibration');
      }
    } finally {
      setStarting(false);
    }
  };

  // Surface server-side error for our session.
  useEffect(() => {
    if (calFailedForSession) {
      setStartError(calError ?? 'calibration failed');
    }
  }, [calFailedForSession, calError]);

  if (!open) return null;

  const progressLabel =
    mine && calPhase === 'warming'
      ? 'WARMING UP… waiting for RX buffers'
      : mine && calPhase === 'starting'
        ? 'STARTING…'
        : `BASELINE — ${calRemaining}s remaining`;

  const startButtonLabel = calInProgress
    ? 'CALIBRATING…'
    : calCompleteForSession || (calPhase === 'ready' && !mine)
      ? 'RE-CALIBRATE'
      : 'START BASELINE';

  const errorToShow = startError || (calFailedForSession ? calError : null);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'rgba(2, 6, 12, 0.82)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
    }}>
      <div style={{
        width: '100%',
        maxWidth: 520,
        background: 'var(--co-bg-panel)',
        border: '1px solid var(--co-border-default)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-panel)',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px',
          borderBottom: '1px solid var(--co-border-subtle)',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-lg)',
              fontWeight: 600,
              color: 'var(--co-text-primary)',
            }}>
              CALIBRATION WIZARD
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: 'var(--co-text-muted)',
            }}>
              Step {step + 1} / {STEPS.length} — {STEPS[step]}
            </div>
          </div>
          <button
            id="space-reader-wizard-close"
            name="wizard-close"
            type="button"
            onClick={onClose}
            disabled={calInProgress}
            title={calInProgress ? 'Wait for calibration to finish' : undefined}
            style={{
              background: 'transparent',
              border: '1px solid var(--co-border-subtle)',
              color: 'var(--co-text-muted)',
              borderRadius: 4,
              padding: '4px 8px',
              cursor: calInProgress ? 'not-allowed' : 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              opacity: calInProgress ? 0.5 : 1,
            }}
          >
            CLOSE
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, padding: '10px 14px 0' }}>
          {STEPS.map((label, i) => (
            <Badge
              key={label}
              kind={i === step ? 'info' : i < step ? 'ok' : 'neutral'}
              label={label}
            />
          ))}
        </div>

        <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {step === 0 && (
            <>
              <p style={{
                margin: 0,
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--co-text-secondary)',
                lineHeight: 1.5,
              }}>
                Measure your room in metres. Pick one corner as origin (0, 0) — that is where{' '}
                <strong>RX_1</strong> sits.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label htmlFor="room-width-m" style={labelStyle}>Width (m)</label>
                  <input id="room-width-m" name="room-width-m" type="number" min="0.5" step="0.1"
                    value={widthM} onChange={(e) => setWidthM(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="room-depth-m" style={labelStyle}>Depth (m)</label>
                  <input id="room-depth-m" name="room-depth-m" type="number" min="0.5" step="0.1"
                    value={depthM} onChange={(e) => setDepthM(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="room-height-m" style={labelStyle}>Ceiling height (m)</label>
                  <input id="room-height-m" name="room-height-m" type="number" min="2" step="0.1"
                    value={heightM} onChange={(e) => setHeightM(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="wall-inset-m" style={labelStyle}>Wall inset (m)</label>
                  <input id="wall-inset-m" name="wall-inset-m" type="number" min="0" step="0.05"
                    value={insetM} onChange={(e) => setInsetM(e.target.value)} style={inputStyle} />
                </div>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="sensor-height-m" style={labelStyle}>Sensor height (m)</label>
                  <input id="sensor-height-m" name="sensor-height-m" type="number" min="0.5" step="0.1"
                    value={sensorH} onChange={(e) => setSensorH(e.target.value)} style={inputStyle} />
                </div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <p style={{
                margin: 0,
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--co-text-secondary)',
                lineHeight: 1.5,
              }}>
                Measure the distance between each adjacent ESP along the walls (tape measure).
                Path: RX_1 → RX_2 → RX_3 → RX_4 → back to RX_1.
              </p>
              <pre style={{
                margin: 0,
                padding: 10,
                background: 'var(--co-bg-elevated)',
                border: '1px solid var(--co-border-subtle)',
                borderRadius: 4,
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--co-cyan-400)',
                lineHeight: 1.5,
              }}>
{`RX_4 ───d34─── RX_3
  │             │
 d41           d23
  │             │
 RX_1 ───d12─── RX_2`}
              </pre>
              <button
                id="space-reader-wizard-auto-dist"
                name="auto-distances"
                type="button"
                onClick={applyAutoDistances}
                style={{
                  alignSelf: 'flex-start',
                  padding: '4px 10px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--co-cyan-400)',
                  background: 'rgba(0,212,255,0.08)',
                  border: '1px solid var(--co-border-default)',
                  borderRadius: 4,
                  cursor: 'pointer',
                }}
              >
                USE AUTO FROM ROOM SIZE
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label htmlFor="dist-rx1-rx2" style={labelStyle}>RX_1 → RX_2 (m)</label>
                  <input id="dist-rx1-rx2" name="dist-rx1-rx2" type="number" min="0.5" step="0.05"
                    value={d12} onChange={(e) => setD12(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="dist-rx2-rx3" style={labelStyle}>RX_2 → RX_3 (m)</label>
                  <input id="dist-rx2-rx3" name="dist-rx2-rx3" type="number" min="0.5" step="0.05"
                    value={d23} onChange={(e) => setD23(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="dist-rx3-rx4" style={labelStyle}>RX_3 → RX_4 (m)</label>
                  <input id="dist-rx3-rx4" name="dist-rx3-rx4" type="number" min="0.5" step="0.05"
                    value={d34} onChange={(e) => setD34(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="dist-rx4-rx1" style={labelStyle}>RX_4 → RX_1 (m)</label>
                  <input id="dist-rx4-rx1" name="dist-rx4-rx1" type="number" min="0.5" step="0.05"
                    value={d41} onChange={(e) => setD41(e.target.value)} style={inputStyle} />
                </div>
              </div>
              {saveError && (
                <div style={{ color: 'var(--co-red)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
                  {saveError}
                </div>
              )}
            </>
          )}

          {step === 2 && (
            <>
              <p style={{
                margin: 0,
                fontFamily: 'var(--font-body)',
                fontSize: 'var(--text-sm)',
                color: 'var(--co-text-secondary)',
                lineHeight: 1.5,
              }}>
                Leave the room empty and still for {BASELINE_S} seconds. The backend records each
                node&apos;s idle noise floor and subtracts it from live motion scores.
              </p>
              {Object.keys(geometry.nodes).length > 0 && (
                <div style={{
                  padding: 10,
                  background: 'var(--co-bg-elevated)',
                  border: '1px solid var(--co-border-subtle)',
                  borderRadius: 4,
                }}>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: 'var(--co-text-muted)',
                    marginBottom: 6,
                    letterSpacing: 'var(--tracking-wide)',
                  }}>
                    COMPUTED NODE POSITIONS (m)
                  </div>
                  {(['rx_1', 'rx_2', 'rx_3', 'rx_4', 'tx'] as const).map((id) => {
                    const pos = geometry.nodes[id];
                    if (!pos) return null;
                    return (
                      <div key={id} style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 10,
                        color: 'var(--co-cyan-400)',
                        lineHeight: 1.6,
                      }}>
                        {id.toUpperCase()}: ({pos[0].toFixed(2)}, {pos[1].toFixed(2)}, {pos[2].toFixed(2)})
                      </div>
                    );
                  })}
                </div>
              )}
              {!backendReady && (
                <div style={{ color: 'var(--co-amber)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
                  Backend not connected or no UDP nodes yet.
                </div>
              )}
              {calInProgress && (
                <div style={{ color: 'var(--co-amber)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
                  Calibration in progress — leave the room empty and do not close this wizard.
                </div>
              )}
              {calInProgress && (
                <Bar
                  value={calProgressPct}
                  max={100}
                  color="amber"
                  showValue
                  animate={false}
                  label={progressLabel}
                />
              )}
              {errorToShow && (
                <div style={{ color: 'var(--co-red)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
                  {errorToShow}
                </div>
              )}
              {calCompleteForSession && (
                <Badge kind="ok" label="CALIBRATION COMPLETE" glow />
              )}
            </>
          )}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '10px 14px 14px',
          borderTop: '1px solid var(--co-border-subtle)',
        }}>
          <button
            id="space-reader-wizard-back"
            name="wizard-back"
            type="button"
            disabled={step === 0 || calInProgress}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            style={{
              padding: '6px 12px',
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--text-xs)',
              color: step === 0 ? 'var(--co-text-muted)' : 'var(--co-text-secondary)',
              background: 'transparent',
              border: '1px solid var(--co-border-subtle)',
              borderRadius: 4,
              cursor: step === 0 ? 'not-allowed' : 'pointer',
            }}
          >
            BACK
          </button>
          {step < 2 ? (
            <button
              id="space-reader-wizard-next"
              name="wizard-next"
              type="button"
              disabled={step === 1 && saving}
              onClick={() => { if (step === 0) handleNextFromRoom(); else void handleSaveAndNext(); }}
              style={{
                padding: '6px 14px',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                letterSpacing: 'var(--tracking-wider)',
                textTransform: 'uppercase',
                color: 'var(--co-cyan-400)',
                background: 'rgba(0,212,255,0.08)',
                border: '1px solid var(--co-border-default)',
                borderRadius: 4,
                cursor: saving ? 'wait' : 'pointer',
              }}
            >
              {step === 1 ? (saving ? 'SAVING…' : 'SAVE & CONTINUE') : 'NEXT'}
            </button>
          ) : (
            <button
              id="space-reader-wizard-start-baseline"
              name="wizard-start-baseline"
              type="button"
              disabled={!backendReady || calInProgress}
              onClick={() => void handleStartBaseline()}
              style={{
                padding: '6px 14px',
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--text-xs)',
                letterSpacing: 'var(--tracking-wider)',
                textTransform: 'uppercase',
                color: !backendReady || calInProgress ? 'var(--co-text-muted)' : 'var(--co-cyan-400)',
                background: 'rgba(0,212,255,0.08)',
                border: '1px solid var(--co-border-default)',
                borderRadius: 4,
                cursor: !backendReady || calInProgress ? 'not-allowed' : 'pointer',
              }}
            >
              {startButtonLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
