import type { ReactNode } from 'react';
import { Panel } from '@/components/ui/Panel';
import { KPI } from '@/components/ui/KPI';
import { Live } from '@/components/ui/Live';
import { Badge } from '@/components/ui/Badge';
import { Rail } from '@/components/ui/Rail';
import { Bar } from '@/components/ui/Bar';
import type { ClusterKPI } from '@/hooks/useClusterRollup';

export interface TopicBreakdownRow {
  label: string;
  pct: number;
  color?: 'cyan' | 'green' | 'amber' | 'red';
}

interface TopicScaffoldProps {
  title: string;
  code: string;
  kpis: ClusterKPI[];
  breakdownTitle?: string;
  breakdown?: TopicBreakdownRow[];
  charts?: ReactNode;
  panels?: ReactNode;
  status?: 'PREVIEW' | 'BETA' | 'LIVE';
}

export function TopicScaffold({
  title, code, kpis, breakdownTitle, breakdown, charts, panels, status = 'PREVIEW',
}: TopicScaffoldProps) {
  return (
    <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-xl)',
          fontWeight: 600,
          color: 'var(--co-text-primary)',
        }}>
          {title}
        </span>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          color: 'var(--co-text-muted)',
        }}>
          // {code}
        </span>
        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge kind={status === 'LIVE' ? 'ok' : 'info'} label={status} />
          <Live />
        </span>
      </div>

      {kpis.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(4, kpis.length)}, 1fr)`, gap: 8 }}>
          {kpis.map(k => <KPI key={k.label} {...k} />)}
        </div>
      )}

      {breakdown && breakdown.length > 0 && (
        <Panel title={breakdownTitle ?? 'BREAKDOWN'} code="MOCK SPLIT">
          <Rail label="DISTRIBUTION" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {breakdown.map(({ label, pct, color }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 9,
                  color: 'var(--co-text-muted)',
                  letterSpacing: 'var(--tracking-wide)',
                  width: 160,
                  flexShrink: 0,
                }}>
                  {label}
                </span>
                <div style={{ flex: 1 }}>
                  <Bar value={pct} color={color} showValue />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      )}

      {charts && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 12 }}>
          {charts}
        </div>
      )}

      {panels}
    </div>
  );
}
