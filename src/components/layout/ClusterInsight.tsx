import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import { KPI } from '@/components/ui/KPI';
import { Live } from '@/components/ui/Live';
import { Badge } from '@/components/ui/Badge';
import { Rail } from '@/components/ui/Rail';
import { findClusterById } from '@/config/nav';
import { useClusterRollup } from '@/hooks/useClusterRollup';

interface ClusterInsightProps {
  clusterId: string;
}

const STATUS_KIND = {
  ok:    'ok',
  warn:  'warn',
  alert: 'alert',
  info:  'info',
} as const;

export function ClusterInsight({ clusterId }: ClusterInsightProps) {
  const cluster = findClusterById(clusterId);
  const rollup = useClusterRollup(clusterId);

  if (!cluster) return null;

  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-xl)',
          fontWeight: 600,
          color: 'var(--co-text-primary)',
        }}>
          {cluster.label}
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--co-text-muted)',
        }}>
          // {rollup.headline}
        </span>
        <span style={{ marginLeft: 'auto' }}><Live label="LIVE" /></span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
        {rollup.kpis.map(k => (
          <KPI key={k.label} {...k} />
        ))}
      </div>

      <Rail label={`${cluster.items.length} TOPICS`} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 10,
      }}>
        {cluster.items.map(item => {
          const stat = rollup.topics[item.slug];
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <Panel title={item.label.toUpperCase()} code={stat?.secondary ?? 'OPEN'}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  minHeight: 48,
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-2xl)',
                      fontWeight: 600,
                      color: 'var(--co-text-primary)',
                      lineHeight: 1,
                    }}>
                      {stat?.primary ?? '—'}
                    </span>
                    {stat && (
                      <Badge kind={STATUS_KIND[stat.status]} label={stat.status.toUpperCase()} />
                    )}
                  </div>
                  <span style={{ color: 'var(--co-cyan-400)', display: 'flex' }}>
                    <ArrowRight size={18} />
                  </span>
                </div>
              </Panel>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
