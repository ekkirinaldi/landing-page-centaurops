// chrome.jsx — TopBar, LeftNav, AgentSidebar

function TopBar({ scenario, scenarios, alerts }) {
  const sc = scenarios[scenario] || scenarios.day;
  return (
    <div className="topbar">
      <div className="topbar-l">
        <div className="brand">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2 L22 12 L12 22 L2 12 Z" stroke="#00D4FF" strokeWidth="1.4" fill="rgba(0,212,255,0.08)" />
            <path d="M12 6 L18 12 L12 18 L6 12 Z" stroke="#00D4FF" strokeWidth="1" fill="none" />
            <circle cx="12" cy="12" r="2" fill="#00D4FF" />
          </svg>
          <div className="brand-text">
            <span className="brand-name">AGRAHA-OS</span>
            <span className="brand-sub">BUILDING MGMT // v3.2.1</span>
          </div>
        </div>
        <div className="topbar-divider"></div>
        <div className="topbar-breadcrumb">
          <span className="bc-sys">PORTFOLIO</span>
          <span className="bc-sep">/</span>
          <span className="bc-cur">PT Artha Graha Network — Jakarta CBD</span>
        </div>
      </div>

      <div className="topbar-r">
        <Live label="LIVE TELEMETRY" />
        <div className="topbar-clock">
          <span className="clock-label">JKT</span>
          <span className="clock-time">{sc.label}</span>
        </div>
        <div className={`topbar-alerts ${alerts > 0 ? 'topbar-alerts-on' : ''}`}>
          <span className="alert-dot"></span>
          <span className="alert-count">{alerts}</span>
          <span className="alert-label">ACTIVE</span>
        </div>
        <div className="topbar-user">
          <div className="user-avatar">RW</div>
          <div className="user-meta">
            <span className="user-name">R. Wirawan</span>
            <span className="user-role">PORTFOLIO DIR.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview',     icon: 'grid',   active: true },
  { id: 'ops',      label: 'Operations',   icon: 'pulse' },
  { id: 'assets',   label: 'Assets',       icon: 'box'    },
  { id: 'sec',      label: 'Security',     icon: 'shield' },
  { id: 'hvac',     label: 'HVAC & IAQ',   icon: 'wind'   },
  { id: 'energy',   label: 'Energy',       icon: 'bolt'   },
  { id: 'fire',     label: 'Fire & Life',  icon: 'flame'  },
  { id: 'elev',     label: 'Elevators',    icon: 'arrows' },
  { id: 'wo',       label: 'Work Orders',  icon: 'wrench' },
  { id: 'tenants',  label: 'Tenants',      icon: 'users'  },
  { id: 'vendor',   label: 'Vendors',      icon: 'truck'  },
  { id: 'esg',      label: 'ESG',          icon: 'leaf'   },
];

function NavIcon({ name }) {
  const s = { stroke: 'currentColor', strokeWidth: 1.4, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    grid:   <><rect x="3" y="3" width="7" height="7" {...s} /><rect x="14" y="3" width="7" height="7" {...s} /><rect x="3" y="14" width="7" height="7" {...s} /><rect x="14" y="14" width="7" height="7" {...s} /></>,
    pulse:  <path d="M3 12 H7 L9 6 L13 18 L15 10 L17 13 H21" {...s} />,
    box:    <><path d="M3 7 L12 3 L21 7 L12 11 Z" {...s} /><path d="M3 7 V17 L12 21 L21 17 V7" {...s} /><path d="M12 11 V21" {...s} /></>,
    shield: <path d="M12 3 L20 6 V12 C20 17 16 20 12 21 C8 20 4 17 4 12 V6 Z" {...s} />,
    wind:   <><path d="M3 8 H14 A3 3 0 1 0 11 5" {...s} /><path d="M3 12 H18 A3 3 0 1 1 15 15" {...s} /><path d="M3 16 H10" {...s} /></>,
    bolt:   <path d="M13 2 L4 14 H11 L10 22 L20 9 H13 Z" {...s} />,
    flame:  <path d="M12 3 C12 8 7 9 7 14 A5 5 0 0 0 17 14 C17 11 14 10 14 7 C14 5 13 4 12 3 Z" {...s} />,
    arrows: <><path d="M8 6 L4 10 H12 L8 6 Z" fill="currentColor" stroke="none" /><path d="M16 18 L20 14 H12 L16 18 Z" fill="currentColor" stroke="none" /><path d="M8 6 V18 M16 6 V18" {...s} /></>,
    wrench: <path d="M14 3 A5 5 0 0 0 9 11 L3 17 L5 19 L11 13 A5 5 0 0 0 19 8 L16 11 L13 8 Z" {...s} />,
    users:  <><circle cx="9" cy="8" r="3" {...s} /><circle cx="17" cy="9" r="2.5" {...s} /><path d="M3 19 C3 15 6 13 9 13 C12 13 15 15 15 19" {...s} /><path d="M14 19 C14 16 16 14.5 17 14.5 C19 14.5 21 16 21 19" {...s} /></>,
    truck:  <><rect x="2" y="7" width="11" height="9" {...s} /><path d="M13 10 H17 L20 13 V16 H13" {...s} /><circle cx="6" cy="18" r="1.6" {...s} /><circle cx="17" cy="18" r="1.6" {...s} /></>,
    leaf:   <path d="M5 19 C5 11 11 5 19 5 C19 13 13 19 5 19 Z M5 19 C8 16 13 13 17 9" {...s} />,
  };
  return <svg width="18" height="18" viewBox="0 0 24 24">{paths[name]}</svg>;
}

function LeftNav() {
  return (
    <nav className="leftnav">
      <div className="leftnav-top">
        {NAV_ITEMS.map(item => (
          <button key={item.id} className={`nav-btn ${item.active ? 'nav-btn-active' : ''}`} title={item.label}>
            <NavIcon name={item.icon} />
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="leftnav-bot">
        <button className="nav-btn" title="Settings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="12" cy="12" r="3" />
            <path d="M19 12 L21 12 M3 12 L5 12 M12 3 L12 5 M12 19 L12 21 M5.6 5.6 L7 7 M17 17 L18.4 18.4 M5.6 18.4 L7 17 M17 7 L18.4 5.6" />
          </svg>
          <span className="nav-label">Settings</span>
        </button>
      </div>
    </nav>
  );
}

function AgentSidebar({ feed, scenario }) {
  return (
    <aside className="agents">
      <div className="agents-head">
        <div className="agents-title">
          <span className="agents-glyph">⬢</span>
          <span>CENTAUROPS AGENTS</span>
        </div>
        <Live label="ACTIVE" />
      </div>

      <div className="agents-stats">
        <div className="agents-stat">
          <span className="as-num">12</span>
          <span className="as-lbl">deployed</span>
        </div>
        <div className="agents-stat">
          <span className="as-num">847</span>
          <span className="as-lbl">acts / 24h</span>
        </div>
        <div className="agents-stat">
          <span className="as-num as-num-ok">98.4%</span>
          <span className="as-lbl">confidence</span>
        </div>
      </div>

      <div className="agents-rail">
        <span className="rail-bar"></span>
        <span className="rail-lbl">LIVE ACTIVITY</span>
        <span className="rail-line"></span>
      </div>

      <div className="agents-feed">
        {feed.map((row, i) => (
          <div key={i} className={`feed-row feed-row-${row.sev}`}>
            <div className="feed-meta">
              <span className="feed-t">{row.t}</span>
              <span className={`feed-sev feed-sev-${row.sev}`}>
                {row.sev === 'ok' ? '✓' : row.sev === 'wait' ? '◌' : '!'}
              </span>
            </div>
            <div className="feed-agent">{row.agent}</div>
            <div className="feed-action">{row.action}</div>
            <div className={`feed-impact feed-impact-${row.sev}`}>{row.impact}</div>
          </div>
        ))}
      </div>

      <div className="agents-ask">
        <div className="ask-prompt">
          <span className="ask-glyph">›</span>
          <input className="ask-input" placeholder="Ask agents — e.g. 'why is TRT-28 energy up 18%?'" readOnly />
          <button className="ask-send">SEND</button>
        </div>
        <div className="ask-suggest">
          <span className="sug">Summarize today's incidents</span>
          <span className="sug">Forecast tomorrow's PLN demand</span>
          <span className="sug">Draft ESG report Q2</span>
        </div>
      </div>
    </aside>
  );
}

Object.assign(window, { TopBar, LeftNav, AgentSidebar });
