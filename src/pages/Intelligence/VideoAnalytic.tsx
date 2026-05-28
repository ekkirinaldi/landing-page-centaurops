import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Live } from '@/components/ui/Live';
import { Rail } from '@/components/ui/Rail';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { VIDEO_ANALYTIC_FEEDS, getAnalyticFeed } from '@/design-system/cctv';
import { CCTVTile } from './CCTVTile';
import { ChartCard } from '@/components/charts/ChartCard';
import { RankedBar } from '@/components/charts/RankedBar';
import { Heatmap } from '@/components/charts/Heatmap';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import { mockTrend, mockHeatmap } from '@/design-system/data';

const TYPE_KIND = { OFFICE: 'info', RETAIL: 'warn', HOTEL: 'neutral' } as const;

export default function VideoAnalytic() {
  const navigate = useNavigate();
  const { buildings } = usePortfolioData();

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-xl)',
          fontWeight: 600,
          color: 'var(--co-text-primary)',
        }}>
          VIDEO ANALYTIC
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--co-text-muted)',
        }}>
          // {VIDEO_ANALYTIC_FEEDS.length} LIVE ANALYTIC FEEDS
        </span>
        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge kind="info" label="PREVIEW" />
          <Live />
        </span>
      </div>

      <Rail label="LIVE ANALYTIC FEEDS" />
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: 10,
        marginTop: 8,
        marginBottom: 12,
      }}>
        {VIDEO_ANALYTIC_FEEDS.map(camera => (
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 12, marginBottom: 12 }}>
        <ChartCard title="CAMERA HEALTH" code="ONLINE %">
          <RankedBar
            items={VIDEO_ANALYTIC_FEEDS.map((cam, i) => {
              const v = 92 + ((i * 7) % 8);
              return { label: cam.id, value: v, color: '#00FF88' };
            })}
            unit="%"
            height={180}
          />
        </ChartCard>
        <ChartCard title="MOTION HEATMAP" code="HOUR × DAY">
          <Heatmap
            matrix={mockHeatmap(7, 24, 167)}
            xLabels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
            yLabels={['MON','TUE','WED','THU','FRI','SAT','SUN']}
            height={180}
            valueLabel="events"
          />
        </ChartCard>
        <ChartCard title="OCCUPANCY" code="24H">
          <TrendLine
            series={[{ name: 'Detected', data: mockTrend(24, 240, 80, 168), color: '#00D4FF' }]}
            labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
            height={160}
            showLegend={false}
          />
        </ChartCard>
        <ChartCard title="EVENT MIX" code="24H">
          <Donut
            data={[
              { name: 'MOTION', value: 62 },
              { name: 'TAILGATE', value: 12 },
              { name: 'LOITER', value: 14 },
              { name: 'OBJECT', value: 8 },
              { name: 'OTHER', value: 4 },
            ]}
            centerLabel="EVENTS"
            centerValue="284"
            height={160}
          />
        </ChartCard>
      </div>

      <Rail label={`${buildings.length} BUILDINGS · DRILL DOWN`} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
        gap: 10,
        marginTop: 8,
      }}>
        {buildings.map((building, index) => {
          const preview = getAnalyticFeed(index);

          return (
            <div
              key={building.id}
              onClick={() => navigate(`/intelligence/video-analytic/${building.id}`)}
              style={{
                background: 'var(--co-bg-panel)',
                border: '1px solid var(--co-border-subtle)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'border-color 150ms, box-shadow 150ms',
                position: 'relative',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--co-border-active)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-glow-sm)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--co-border-subtle)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              <span style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: 6,
                height: 6,
                borderTop: '2px solid var(--co-cyan-400)',
                borderRight: '2px solid var(--co-cyan-400)',
                zIndex: 1,
              }} />

              <CCTVTile camera={preview} compact />

              <div style={{ padding: '10px 12px' }}>
                <div style={{ display: 'flex', gap: 6, marginBottom: 6, alignItems: 'center' }}>
                  <Badge kind={TYPE_KIND[building.type]} label={building.code} />
                  <Badge kind="neutral" label={building.type} />
                  <span style={{
                    marginLeft: 'auto',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    color: 'var(--co-cyan-400)',
                    letterSpacing: 'var(--tracking-wide)',
                  }}>
                    {VIDEO_ANALYTIC_FEEDS.length} FEEDS
                  </span>
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-md)',
                  fontWeight: 600,
                  color: 'var(--co-text-primary)',
                  marginBottom: 2,
                  lineHeight: 1.2,
                }}>
                  {building.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--co-text-muted)',
                }}>
                  {building.location} · {building.floors}F
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
