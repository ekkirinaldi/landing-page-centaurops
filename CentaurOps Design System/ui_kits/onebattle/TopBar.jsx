// OneBattle — Top Bar Component

const OBTopBar = ({ threatLevel = 'NORMAL' }) => {
  const [time, setTime] = React.useState(new Date());
  React.useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const zulu = time.toISOString().replace('T', ' ').slice(0, 19) + 'Z';
  const threatColor = threatLevel === 'ABORT' ? '#FF4500' : threatLevel === 'HIGH' ? '#FF8C00' : '#00D4FF';

  const s = {
    bar: {
      background: '#020810', borderBottom: '1px solid rgba(0,212,255,0.15)',
      padding: '0 12px', height: 28,
      display: 'flex', alignItems: 'center', gap: 0,
      fontFamily: "'Share Tech Mono', monospace", fontSize: 9, letterSpacing: '0.1em',
      flexShrink: 0,
    },
    seg: { padding: '0 10px', borderRight: '1px solid rgba(0,212,255,0.12)', color: '#3A5470', display: 'flex', alignItems: 'center', gap: 5 },
    val: { color: '#00D4FF' },
    center: { flex: 1, textAlign: 'center', color: '#E0F4FF', fontSize: 12, letterSpacing: '0.15em' },
    threat: { marginLeft: 'auto', padding: '0 10px', display: 'flex', alignItems: 'center', gap: 6 },
    threatBadge: {
      background: `${threatColor}22`, border: `1px solid ${threatColor}88`,
      borderRadius: 1, padding: '1px 7px', color: threatColor,
      fontSize: 9, letterSpacing: '0.15em', fontWeight: 700,
      boxShadow: threatLevel === 'ABORT' ? `0 0 8px ${threatColor}44` : 'none',
    },
  };

  return (
    <div style={s.bar}>
      <div style={s.seg}><span>CENTAUROPS</span><span style={s.val}>SYSTEMS</span></div>
      <div style={s.seg}><span>FOO-ALPHA</span></div>
      <div style={s.seg}><span>SAT-RELAY</span><span style={{...s.val, color:'#00FF88'}}>●</span></div>
      <div style={s.seg}><span>CRYPTO:</span><span style={{...s.val, color:'#00FF88'}}>ON</span></div>
      <div style={s.center}>{zulu}</div>
      <div style={s.threat}>
        <span style={{color:'#3A5470'}}>THREAT:</span>
        <span style={s.threatBadge}>{threatLevel}</span>
      </div>
      <div style={{...s.seg, borderRight:'none', borderLeft:'1px solid rgba(0,212,255,0.12)', gap:8}}>
        <span style={{color:'#00FF88'}}>▮▮▮</span>
        <span style={s.val}>SECURE</span>
      </div>
    </div>
  );
};

Object.assign(window, { OBTopBar });
