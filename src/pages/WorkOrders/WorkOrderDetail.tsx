import type { WorkOrder } from '@/types/workorder';
import { Badge } from '@/components/ui/Badge';
import { Sev } from '@/components/ui/Sev';
import { Rail } from '@/components/ui/Rail';
import { X } from 'lucide-react';
import type { AlertSev } from '@/types/alert';

interface WorkOrderDetailProps {
  wo: WorkOrder;
  onClose: () => void;
}

const PRI_KIND: Record<string, AlertSev> = { P1: 'alert', P2: 'warn', P3: 'info' };
const STAT_KIND: Record<string, AlertSev> = {
  IN_PROGRESS: 'wait',
  DISPATCHED:  'ok',
  OVERDUE:     'alert',
  SCHEDULED:   'info',
  CLOSED:      'ok',
  PENDING:     'wait',
};

const MOCK_LOG = [
  { t: '14:38', user: 'HVAC_OPTIMIZER', msg: 'Anomaly detected — auto-generated work order' },
  { t: '14:39', user: 'DISPATCH_AGENT', msg: 'Vendor notified via WhatsApp API' },
  { t: '14:40', user: 'SYSTEM',         msg: 'ETA confirmed: 38 minutes' },
];

export function WorkOrderDetail({ wo, onClose }: WorkOrderDetailProps) {
  return (
    <div style={{
      position: 'fixed', top: 0, right: 0, bottom: 0,
      width: 400,
      background: 'rgba(5,13,26,0.97)',
      backdropFilter: 'blur(12px)',
      borderLeft: '1px solid var(--co-border-default)',
      zIndex: 100,
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-glow-md)',
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--co-border-subtle)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
            <Sev kind={PRI_KIND[wo.pri] ?? 'info'} label={wo.pri} />
            <Badge kind={STAT_KIND[wo.stat] ?? 'neutral'} label={wo.stat.replace('_', ' ')} />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--co-text-primary)', lineHeight: 1.3 }}>
            {wo.subj}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--co-text-muted)', marginTop: 4 }}>
            {wo.id} · {wo.bld} · AGE: {wo.age}
          </div>
        </div>
        <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--co-text-muted)', cursor: 'pointer', padding: 0, marginTop: 2 }}>
          <X size={16} />
        </button>
      </div>

      {/* Details */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
          {[
            { label: 'BUILDING', value: wo.bld },
            { label: 'PRIORITY', value: wo.pri },
            { label: 'VENDOR', value: wo.vendor },
            { label: 'STATUS', value: wo.stat.replace('_', ' ') },
            { label: 'AGE', value: wo.age },
            { label: 'SLA', value: wo.pri === 'P1' ? '2h' : wo.pri === 'P2' ? '4h' : '8h' },
          ].map(({ label, value }) => (
            <div key={label} style={{ background: 'var(--co-bg-elevated)', borderRadius: 'var(--radius-sm)', padding: '8px 10px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wider)', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--co-text-primary)' }}>{value}</div>
            </div>
          ))}
        </div>

        <Rail label="ACTIVITY LOG" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
          {MOCK_LOG.map((entry, i) => (
            <div key={i} style={{
              padding: '6px 10px',
              borderLeft: '2px solid var(--co-border-default)',
              marginLeft: 6,
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', marginBottom: 2 }}>
                {entry.t} — <span style={{ color: 'var(--co-cyan-400)' }}>{entry.user}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-xs)', color: 'var(--co-text-secondary)' }}>
                {entry.msg}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer actions */}
      <div style={{ padding: '10px 16px', borderTop: '1px solid var(--co-border-subtle)', display: 'flex', gap: 8 }}>
        {wo.stat !== 'CLOSED' && (
          <button style={{
            flex: 1, background: 'rgba(0,212,255,0.1)', border: '1px solid var(--co-border-active)',
            borderRadius: 'var(--radius-md)', color: 'var(--co-cyan-400)', fontFamily: 'var(--font-mono)',
            fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wide)', padding: '8px 0', cursor: 'pointer',
          }}>
            ACKNOWLEDGE
          </button>
        )}
        <button style={{
          flex: 1, background: 'rgba(0,255,136,0.08)', border: '1px solid var(--co-border-success)',
          borderRadius: 'var(--radius-md)', color: 'var(--co-green)', fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wide)', padding: '8px 0', cursor: 'pointer',
        }}>
          CLOSE WO
        </button>
      </div>
    </div>
  );
}
