// OneBattle — Asset Panel (right column)

const DRONES = [
  { id: 'Drone-01', status: 'ACTIVE', task: 'SENSOR', signal: 88, fuel: 66, color: '#00FF88' },
  { id: 'Drone-02', status: 'STANDBY', task: 'RELAY', signal: 72, fuel: 40, color: '#FF8C00' },
  { id: 'Drone-03', status: 'STANDBY', task: 'ISR-PRT', signal: 55, fuel: 31, color: '#FF8C00' },
  { id: 'Drone-04', status: 'ACTIVE', task: 'STRIKE', signal: 91, fuel: 58, color: '#00FF88' },
  { id: 'Drone-05', status: 'STANDBY', task: 'AWACS', signal: 44, fuel: 27, color: '#FF8C00' },
  { id: 'Drone-06', status: 'ALERT', task: 'PERIMETER', signal: 20, fuel: 12, color: '#FF4500' },
  { id: 'Drone-07', status: 'ACTIVE', task: 'RELAY', signal: 95, fuel: 77, color: '#00FF88' },
];

const OBAssetPanel = ({ drones = DRONES }) => {
  const [selected, setSelected] = React.useState(null);

  const statusColor = (s) => s === 'ACTIVE' ? '#00FF88' : s === 'ALERT' ? '#FF4500' : '#FF8C00';
  const barColor = (pct) => pct > 50 ? '#00D4FF' : pct > 25 ? '#FF8C00' : '#FF4500';

  const s = {
    panel: {
      width: 220, flexShrink: 0,
      background: '#0A1628', borderLeft: '1px solid rgba(0,212,255,0.12)',
      display: 'flex', flexDirection: 'column',
    },
    header: {
      padding: '8px 12px', borderBottom: '1px solid rgba(0,212,255,0.12)',
      fontFamily: "'Share Tech Mono'", fontSize: 9, color: '#00D4FF',
      letterSpacing: '0.15em', textTransform: 'uppercase', flexShrink: 0,
      display: 'flex', justifyContent: 'space-between',
    },
    scroll: { overflowY: 'auto', flex: 1 },
    drone: (isSelected, color) => ({
      padding: '8px 12px', borderBottom: '1px solid rgba(0,212,255,0.06)',
      background: isSelected ? `${color}11` : 'transparent',
      borderLeft: isSelected ? `2px solid ${color}` : '2px solid transparent',
      cursor: 'pointer', transition: 'all 150ms',
    }),
    droneTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
    droneName: { fontFamily: "'Share Tech Mono'", fontSize: 9.5, color: '#E0F4FF', letterSpacing: '0.1em' },
    droneStatus: (c) => ({
      fontFamily: "'Share Tech Mono'", fontSize: 8, color: c,
      border: `1px solid ${c}55`, borderRadius: 1, padding: '1px 5px',
      letterSpacing: '0.1em',
    }),
    taskLine: { fontFamily: "'Share Tech Mono'", fontSize: 8, color: '#3A5470', letterSpacing: '0.1em', marginBottom: 5 },
    barRow: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 },
    barLabel: { fontFamily: "'Share Tech Mono'", fontSize: 7.5, color: '#3A5470', width: 28 },
    barTrack: { flex: 1, height: 3, background: 'rgba(0,212,255,0.08)', borderRadius: 1 },
    barFill: (pct) => ({ height: '100%', width: `${pct}%`, background: barColor(pct), borderRadius: 1 }),
    barVal: (pct) => ({ fontFamily: "'Share Tech Mono'", fontSize: 7.5, color: barColor(pct), width: 26, textAlign: 'right' }),
  };

  return (
    <div style={s.panel}>
      <div style={s.header}>
        <span>ORDER ASSET POSITION</span>
        <span style={{ color: '#3A5470' }}>{drones.filter(d => d.status === 'ACTIVE').length}/{drones.length}</span>
      </div>
      <div style={s.scroll}>
        {drones.map((d, i) => {
          const c = statusColor(d.status);
          const isSel = selected === i;
          return (
            <div key={i} style={s.drone(isSel, c)} onClick={() => setSelected(isSel ? null : i)}>
              <div style={s.droneTop}>
                <span style={s.droneName}>{d.id}</span>
                <span style={s.droneStatus(c)}>{d.status}</span>
              </div>
              <div style={s.taskLine}>→ {d.task}</div>
              <div style={s.barRow}>
                <span style={s.barLabel}>SIG</span>
                <div style={s.barTrack}><div style={s.barFill(d.signal)}></div></div>
                <span style={s.barVal(d.signal)}>{d.signal}%</span>
              </div>
              <div style={s.barRow}>
                <span style={s.barLabel}>FUEL</span>
                <div style={s.barTrack}><div style={s.barFill(d.fuel)}></div></div>
                <span style={s.barVal(d.fuel)}>{d.fuel}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

Object.assign(window, { OBAssetPanel });
