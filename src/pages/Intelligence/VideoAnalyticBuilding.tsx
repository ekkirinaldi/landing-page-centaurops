import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Panel } from '@/components/ui/Panel';
import { Sev } from '@/components/ui/Sev';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { VIDEO_ANALYTIC_FEEDS } from '@/design-system/cctv';
import { CCTVTile } from './CCTVTile';

const EVENT_TEMPLATES = [
  { time: '14:22:08', label: 'Store traffic spike detected', sev: 'warn' as const },
  { time: '13:58:41', label: 'Top SKU dwell time exceeded', sev: 'info' as const },
  { time: '13:41:17', label: 'Cross-aisle trajectory anomaly', sev: 'warn' as const },
  { time: '12:09:33', label: 'Occupancy threshold reached', sev: 'alert' as const },
];

export default function VideoAnalyticBuilding() {
  const { buildingId } = useParams<{ buildingId: string }>();
  const navigate = useNavigate();
  const { buildings } = usePortfolioData();

  const building = buildings.find(b => b.id === buildingId);
  const cameras = VIDEO_ANALYTIC_FEEDS;

  if (!building) {
    return (
      <div style={{ padding: 24, fontFamily: 'var(--font-mono)', color: 'var(--co-text-muted)' }}>
        BUILDING NOT FOUND: {buildingId}
      </div>
    );
  }

  const events = cameras.slice(0, 4).map((cam, i) => ({
    cam: cam.id,
    ...EVENT_TEMPLATES[i % EVENT_TEMPLATES.length],
  }));

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={() => navigate('/intelligence/video-analytic')}
          style={{
            background: 'transparent',
            border: '1px solid var(--co-border-subtle)',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--co-text-muted)',
            padding: '5px 8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
          }}
        >
          <ArrowLeft size={12} /> VIDEO ANALYTIC
        </button>
        <Badge kind="info" label={building.code} />
        <Badge kind="neutral" label={building.type} />
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-xl)',
          fontWeight: 600,
          color: 'var(--co-text-primary)',
        }}>
          {building.name}
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--co-text-muted)',
          marginLeft: 'auto',
        }}>
          {building.location} · {building.floors}F · {cameras.length} CAMS
        </span>
      </div>

      <Panel title="LIVE FEEDS" code={`${cameras.length} CAMERAS`}>
        {cameras.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 10,
          }}>
            {cameras.map(camera => (
              <div key={camera.id}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  color: 'var(--co-text-muted)',
                  letterSpacing: 'var(--tracking-wide)',
                  marginBottom: 4,
                }}>
                  {camera.label.toUpperCase()}
                </div>
                <CCTVTile camera={camera} />
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)',
            color: 'var(--co-text-muted)',
            padding: 24,
            textAlign: 'center',
          }}>
            NO CAMERAS CONFIGURED
          </div>
        )}
      </Panel>

      {events.length > 0 && (
        <Panel title="EVENTS" code="LAST 24H">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {events.map((evt, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '90px 80px 1fr 80px',
                  gap: 12,
                  alignItems: 'center',
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--co-cyan-400)',
                }}>
                  {evt.cam}
                </span>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--co-text-muted)',
                }}>
                  {evt.time}
                </span>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--co-text-primary)',
                }}>
                  {evt.label}
                </span>
                <Sev kind={evt.sev} label={evt.sev.toUpperCase()} />
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
