import { useParams, useNavigate } from 'react-router-dom';
import { Panel } from '@/components/ui/Panel';
import { Badge } from '@/components/ui/Badge';
import { KPI } from '@/components/ui/KPI';
import { Rail } from '@/components/ui/Rail';
import { FloorStack } from './FloorStack';
import { EnergyAreaChart } from '@/components/charts/EnergyAreaChart';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { ArrowLeft } from 'lucide-react';

export default function BuildingDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { buildings, curve } = usePortfolioData();

  const building = buildings.find(b => b.id === id);
  if (!building) return (
    <div style={{ padding: 24, fontFamily: 'var(--font-mono)', color: 'var(--co-text-muted)' }}>
      BUILDING NOT FOUND: {id}
    </div>
  );

  const { live } = building;

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={() => navigate('/portfolio/buildings')}
          style={{ background: 'transparent', border: '1px solid var(--co-border-subtle)', borderRadius: 'var(--radius-sm)', color: 'var(--co-text-muted)', padding: '5px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}
        >
          <ArrowLeft size={12} /> PORTFOLIO
        </button>
        <Badge kind="info" label={building.code} />
        <Badge kind="neutral" label={building.type} />
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--co-text-primary)' }}>
          {building.name}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', marginLeft: 'auto' }}>
          {building.location} · Built {building.builtYear} · {building.floors}F · {building.grossArea} m²
        </span>
      </div>

      {/* Two-column body */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 12 }}>
        {/* Left: floor stack + metadata */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Panel title="FLOOR PLAN" code={`${building.floors} FLOORS`}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 40, flexShrink: 0 }}>
                <FloorStack floors={building.floors} floorAlerts={building.floorAlerts} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <Rail label="LEGEND" />
                {[
                  { color: 'rgba(0,212,255,0.2)', label: 'NORMAL' },
                  { color: 'var(--co-amber)', label: 'HVAC / ELEV' },
                  { color: 'var(--co-red)', label: 'SEC / FIRE' },
                ].map(({ color, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 10, height: 4, background: color, borderRadius: 1 }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wide)' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Panel>

          <Panel title="TENANTS">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--co-cyan-400)', lineHeight: 1 }}>{live.tenants}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', marginTop: 2 }}>ACTIVE TENANTS</div>
            {live.leaseExpDays > 0 && live.leaseExpDays <= 30 && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-amber)', marginTop: 6 }}>
                ⚠ LEASE EXPIRING D-{live.leaseExpDays}
              </div>
            )}
          </Panel>
        </div>

        {/* Right: KPIs + chart */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            <KPI label="Occupancy" value={`${live.occ}`} unit="%" />
            <KPI label="Energy" value={`${(live.energy/1000).toFixed(1)}`} unit="MW" />
            <KPI label="Water" value={`${live.water}`} unit="m³/h" />
            <KPI label="IAQ CO₂" value={`${live.co2}`} unit="ppm" />
          </div>

          <Panel title="24H ENERGY PROFILE" code={building.code}>
            <EnergyAreaChart data={curve} height={200} />
          </Panel>
        </div>
      </div>
    </div>
  );
}
