import { Panel } from '@/components/ui/Panel';
import { Live } from '@/components/ui/Live';

export function CopilotBriefing() {
  return (
    <Panel
      title="AI MORNING BRIEFING"
      code="COPILOT"
      action={<Live label="GENERATED" />}
    >
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--text-sm)',
        color: 'var(--co-text-secondary)',
        lineHeight: 1.6,
        margin: 0,
      }}>
        Treasury Tower chiller CH-02 shows early signs of bearing wear — vibration anomaly at <span style={{ color: 'var(--co-amber)' }}>8.2σ above baseline</span>. Recommend scheduling inspection within 72h.
      </p>
      <div style={{ height: 6 }} />
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--text-sm)',
        color: 'var(--co-text-secondary)',
        lineHeight: 1.6,
        margin: 0,
      }}>
        Pacific Place Mall recorded <span style={{ color: 'var(--co-green)' }}>3% lower energy vs. last Tuesday</span>, driven by cooler outdoor temperature (29°C vs. 32°C).
      </p>
      <div style={{ height: 6 }} />
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'var(--text-sm)',
        color: 'var(--co-text-secondary)',
        lineHeight: 1.6,
        margin: 0,
      }}>
        <span style={{ color: 'var(--co-red)' }}>2 unacknowledged alarms</span> in SCBD perimeter zone require attention.
      </p>
    </Panel>
  );
}
