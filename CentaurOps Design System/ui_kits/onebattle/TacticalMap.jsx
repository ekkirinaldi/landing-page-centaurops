// OneBattle — Tactical Map (center panel)

const OBTacticalMap = ({ agents = 4, total = 7, syncPct = 31 }) => {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Background grid
      ctx.strokeStyle = 'rgba(0,212,255,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      // Map silhouette (simplified landmass suggestion)
      ctx.fillStyle = 'rgba(0,212,255,0.06)';
      ctx.beginPath();
      ctx.ellipse(W*0.45, H*0.52, W*0.28, H*0.3, 0.3, 0, Math.PI*2);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,212,255,0.04)';
      ctx.beginPath();
      ctx.ellipse(W*0.6, H*0.35, W*0.15, H*0.18, -0.2, 0, Math.PI*2);
      ctx.fill();

      // Drone positions
      const drones = [
        { x: W*0.35, y: H*0.4, color: '#00FF88', label: 'D-04', active: true },
        { x: W*0.55, y: H*0.55, color: '#FF8C00', label: 'D-02', active: false },
        { x: W*0.48, y: H*0.65, color: '#00D4FF', label: 'D-03', active: true },
        { x: W*0.62, y: H*0.42, color: '#00FF88', label: 'D-07', active: true },
        { x: W*0.3, y: H*0.6, color: '#FF4500', label: 'D-06', active: false },
      ];

      drones.forEach(d => {
        // Pulse ring
        ctx.beginPath();
        ctx.arc(d.x, d.y, 14, 0, Math.PI*2);
        ctx.strokeStyle = d.color + '33';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Dot
        ctx.beginPath();
        ctx.arc(d.x, d.y, 5, 0, Math.PI*2);
        ctx.fillStyle = d.color;
        ctx.fill();

        // Label
        ctx.font = "9px 'Share Tech Mono', monospace";
        ctx.fillStyle = d.color;
        ctx.fillText(d.label, d.x + 8, d.y - 6);

        // Connection lines between active drones
        if (d.active) {
          drones.filter(dd => dd.active && dd !== d).forEach(dd => {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(dd.x, dd.y);
            ctx.strokeStyle = 'rgba(0,212,255,0.08)';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          });
        }
      });

      // Sweep line animation
      const now = Date.now() / 3000;
      const angle = (now % 1) * Math.PI * 2;
      const cx = W * 0.48, cy = H * 0.52, r = Math.min(W, H) * 0.38;
      const grad = ctx.createConicalGradient ? null : null;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, angle - 0.3, angle);
      ctx.closePath();
      ctx.fillStyle = 'rgba(0,212,255,0.06)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx.strokeStyle = 'rgba(0,212,255,0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    draw();
    const raf = setInterval(draw, 50);
    return () => clearInterval(raf);
  }, []);

  const s = {
    panel: { flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', background: '#020810', overflow: 'hidden' },
    header: {
      padding: '6px 14px', borderBottom: '1px solid rgba(0,212,255,0.1)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0,
    },
    htxt: { fontFamily: "'Share Tech Mono'", fontSize: 9, color: '#00D4FF', letterSpacing: '0.15em' },
    metrics: {
      position: 'absolute', top: 40, right: 12, zIndex: 5,
      background: 'rgba(10,22,40,0.85)', border: '1px solid rgba(0,212,255,0.2)',
      borderRadius: 2, padding: '10px 14px', backdropFilter: 'blur(6px)',
    },
    metricVal: { fontFamily: "'Orbitron', sans-serif", fontSize: 24, fontWeight: 700, color: '#E0F4FF', lineHeight: 1 },
    metricLabel: { fontFamily: "'Share Tech Mono'", fontSize: 8, color: '#3A5470', letterSpacing: '0.15em', marginBottom: 10, marginTop: 1 },
    syncBar: { height: 3, background: 'rgba(0,212,255,0.1)', borderRadius: 1, marginTop: 6 },
    syncFill: { height: '100%', background: '#00D4FF', borderRadius: 1, boxShadow: '0 0 6px rgba(0,212,255,0.5)' },
    legend: {
      position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)',
      display: 'flex', gap: 16, zIndex: 5,
      fontFamily: "'Share Tech Mono'", fontSize: 8, letterSpacing: '0.1em',
    },
    legItem: (color) => ({ display: 'flex', alignItems: 'center', gap: 4, color }),
    dot: (color) => ({ width: 6, height: 6, borderRadius: '50%', background: color }),
  };

  return (
    <div style={s.panel}>
      <div style={s.header}>
        <span style={s.htxt}>TACTICAL DISPLAY // SECTOR-7</span>
        <span style={{ ...s.htxt, color: '#3A5470' }}>05.427°N 04.389°E</span>
      </div>
      <canvas ref={canvasRef} width={520} height={380} style={{ flex: 1, width: '100%', height: '100%' }} />
      <div style={s.metrics}>
        <div style={s.metricVal}>{agents}/{total}</div>
        <div style={s.metricLabel}>AGENTS ACTIVE</div>
        <div style={{ ...s.metricVal, color: '#00D4FF', fontSize: 20 }}>{syncPct}%</div>
        <div style={s.metricLabel}>SYNC RATE</div>
        <div style={s.syncBar}><div style={{ ...s.syncFill, width: `${syncPct}%` }}></div></div>
      </div>
      <div style={s.legend}>
        <div style={s.legItem('#00FF88')}><div style={s.dot('#00FF88')}></div>ACTIVE</div>
        <div style={s.legItem('#FF4500')}><div style={s.dot('#FF4500')}></div>THREAT</div>
        <div style={s.legItem('#00D4FF')}><div style={s.dot('#00D4FF')}></div>RELAY</div>
        <div style={s.legItem('#4A6080')}><div style={s.dot('#4A6080')}></div>OFFLINE</div>
      </div>
    </div>
  );
};

Object.assign(window, { OBTacticalMap });
