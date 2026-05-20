// primitives.jsx — shared UI primitives for Agraha BMS

// Panel with corner brackets and optional title rail
function Panel({ title, code, action, children, className = '', noPad = false, height }) {
  const style = height ? { height } : {};
  return (
    <div className={`pnl ${className}`} style={style}>
      <span className="pnl-corner pnl-corner-tl"></span>
      <span className="pnl-corner pnl-corner-tr"></span>
      <span className="pnl-corner pnl-corner-bl"></span>
      <span className="pnl-corner pnl-corner-br"></span>
      {title && (
        <div className="pnl-head">
          <div className="pnl-title">
            {title}
            {code && <span className="pnl-code">// {code}</span>}
          </div>
          {action && <div className="pnl-action">{action}</div>}
        </div>
      )}
      <div className={`pnl-body ${noPad ? 'pnl-body-nopad' : ''}`}>
        {children}
      </div>
    </div>
  );
}

function Dot({ kind = 'ok', size = 6, blink = false }) {
  return <span className={`dot dot-${kind} ${blink ? 'dot-blink' : ''}`} style={{ width: size, height: size }}></span>;
}

function Badge({ kind = 'default', children, glow = false }) {
  return <span className={`bdg bdg-${kind} ${glow ? 'bdg-glow' : ''}`}>{children}</span>;
}

function Sev({ level }) {
  // level: ok / warn / alert / info / wait
  const map = { ok: 'OK', warn: 'WARN', alert: 'ALERT', info: 'INFO', wait: 'WAIT' };
  return <Badge kind={level}>{map[level] || level.toUpperCase()}</Badge>;
}

function KPI({ label, value, unit, delta, deltaKind = 'ok', sub, glow = false }) {
  return (
    <div className={`kpi ${glow ? 'kpi-glow' : ''}`}>
      <div className="kpi-label">{label}</div>
      <div className="kpi-row">
        <div className="kpi-value">
          {value}
          {unit && <span className="kpi-unit">{unit}</span>}
        </div>
        {delta && (
          <div className={`kpi-delta kpi-delta-${deltaKind}`}>
            {delta}
          </div>
        )}
      </div>
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  );
}

// Sparkline — small inline svg line chart
function Spark({ data, color = 'var(--co-cyan-400)', width = 60, height = 18, fill = true }) {
  if (!data || data.length === 0) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = Math.max(1, max - min);
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 2) - 1;
    return [x, y];
  });
  const d = 'M' + pts.map(p => p.join(',')).join(' L ');
  const fillD = d + ` L ${width},${height} L 0,${height} Z`;
  return (
    <svg width={width} height={height} className="spark" style={{ overflow: 'visible' }}>
      {fill && <path d={fillD} fill={color} opacity="0.12" />}
      <path d={d} stroke={color} strokeWidth="1.2" fill="none" />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2" fill={color} />
    </svg>
  );
}

// Progress bar — horizontal with cyan fill
function Bar({ value, max = 100, color = 'cyan', height = 4, label, showValue = false }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="bar-wrap">
      {label && (
        <div className="bar-label">
          <span>{label}</span>
          {showValue && <span className="bar-val">{value}{typeof value === 'number' ? '' : ''}</span>}
        </div>
      )}
      <div className="bar-track" style={{ height }}>
        <div className={`bar-fill bar-fill-${color}`} style={{ width: `${pct}%` }}></div>
      </div>
    </div>
  );
}

// Bracket frame — wraps children with corner brackets, no background
function Bracket({ children, className = '' }) {
  return (
    <div className={`brk ${className}`}>
      <span className="brk-c brk-tl"></span>
      <span className="brk-c brk-tr"></span>
      <span className="brk-c brk-bl"></span>
      <span className="brk-c brk-br"></span>
      {children}
    </div>
  );
}

// Live dot — blinking cyan
function Live({ label = 'LIVE' }) {
  return (
    <span className="live">
      <span className="live-dot"></span>
      <span className="live-lbl">{label}</span>
    </span>
  );
}

// Section divider
function Rail({ label, right }) {
  return (
    <div className="rail">
      <span className="rail-bar"></span>
      <span className="rail-lbl">{label}</span>
      <span className="rail-line"></span>
      {right && <span className="rail-right">{right}</span>}
    </div>
  );
}

Object.assign(window, { Panel, Dot, Badge, Sev, KPI, Spark, Bar, Bracket, Live, Rail });
