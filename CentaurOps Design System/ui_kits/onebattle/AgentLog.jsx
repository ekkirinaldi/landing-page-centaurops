// OneBattle — Agent Log Panel

const LOG_ENTRIES = [
  { id: 'DRONE-04', status: 'active', msg: 'Received task announcement. Capability assessment: 82%. Bid submitted — ETA 4.2min, fuel margin 38%.' },
  { id: 'DRONE-07', status: 'active', msg: 'Received task announcement. Capability assessment: 71%. Counter-bid submitted — ETA 3.8min, sensor suite FULL.' },
  { id: 'SWARM-CTRL', status: 'ctrl', msg: 'Evaluating bids. Drone-07 selected (higher capability score). Award transmitted. Drone-04 released.' },
  { id: 'DRONE-06', status: 'active', msg: 'Acknowledged contract loss. Re-tasking to perimeter relay node BRAND-5. Adjusting flight path.' },
  { id: 'DRONE-04', status: 'active', msg: 'Resource conflict detected with Drone-07 on frequency band 2.4GHz. Initiating negotiation protocol.' },
  { id: 'DRONE-07', status: 'active', msg: 'Frequency conflict acknowledged. Calculating fuel cost for re-routing. Yield accepted — switching to 5.8GHz band.' },
  { id: 'MAS', status: 'sys', msg: 'Mesh Health: NOMINAL. Consensus achieved in 3.1s. Network latency: 12ms.' },
];

const OBAgentLog = ({ entries = LOG_ENTRIES }) => {
  const logRef = React.useRef(null);
  React.useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [entries]);

  const statusColor = (s) => s === 'ctrl' ? '#00D4FF' : s === 'sys' ? '#9B30FF' : '#00FF88';

  const st = {
    panel: {
      display: 'flex', flexDirection: 'column',
      background: '#0A1628', borderRight: '1px solid rgba(0,212,255,0.12)',
      width: 210, flexShrink: 0,
    },
    header: {
      padding: '8px 12px', borderBottom: '1px solid rgba(0,212,255,0.12)',
      fontFamily: "'Share Tech Mono'", fontSize: 9, color: '#00D4FF',
      letterSpacing: '0.15em', textTransform: 'uppercase', flexShrink: 0,
    },
    scroll: { overflowY: 'auto', flex: 1, padding: '8px 0' },
    entry: { padding: '6px 12px', borderBottom: '1px solid rgba(0,212,255,0.05)', cursor: 'default' },
    who: (s) => ({
      fontFamily: "'Share Tech Mono'", fontSize: 9,
      color: statusColor(s), letterSpacing: '0.1em', marginBottom: 2,
      display: 'flex', alignItems: 'center', gap: 4,
    }),
    dot: (s) => ({ width: 5, height: 5, borderRadius: '50%', background: statusColor(s), flexShrink: 0 }),
    msg: { fontFamily: "'Share Tech Mono'", fontSize: 8.5, color: '#7ABBD0', lineHeight: 1.45 },
  };

  return (
    <div style={st.panel}>
      <div style={st.header}>AGENTIC COMMAND // SITREP</div>
      <div ref={logRef} style={st.scroll}>
        {entries.map((e, i) => (
          <div key={i} style={st.entry}>
            <div style={st.who(e.status)}>
              <div style={st.dot(e.status)}></div>
              {e.id}
            </div>
            <div style={st.msg}>{e.msg}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, { OBAgentLog });
