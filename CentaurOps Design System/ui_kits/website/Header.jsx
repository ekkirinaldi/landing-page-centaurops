// CentaurOps Website — Header Component
// Renders: status bar + main navigation

const WebHeader = ({ activePage = 'platform', onNavigate }) => {
  const navItems = [
    { id: 'platform', label: 'Platform' },
    { id: 'onebattle', label: 'OneBattle' },
    { id: 'usecases', label: 'Use Cases' },
    { id: 'architecture', label: 'Architecture' },
  ];

  const headerStyles = {
    wrapper: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 },
    statusBar: {
      background: 'rgba(2,8,16,0.95)',
      borderBottom: '1px solid rgba(0,212,255,0.08)',
      padding: '3px 32px',
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 9,
      letterSpacing: '0.12em',
    },
    statusItem: { color: '#3A5470' },
    statusVal: { color: '#00D4FF' },
    nav: {
      background: 'rgba(5,13,26,0.92)',
      borderBottom: '1px solid rgba(0,212,255,0.15)',
      padding: '0 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 56,
      backdropFilter: 'blur(12px)',
    },
    logo: { display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' },
    logoMark: {
      width: 32, height: 32,
      border: '1.5px solid #00D4FF',
      borderRadius: 2,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 0 10px rgba(0,212,255,0.4)',
    },
    logoText: {
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 13, letterSpacing: '0.2em',
      color: '#E0F4FF', textTransform: 'uppercase', fontWeight: 700,
    },
    logoSub: { fontSize: 8, color: '#00D4FF', letterSpacing: '0.2em' },
    navLinks: { display: 'flex', gap: 28, alignItems: 'center' },
    navLink: (active) => ({
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 11, letterSpacing: '0.14em',
      color: active ? '#00D4FF' : '#7ABBD0',
      textTransform: 'uppercase', cursor: 'pointer',
      borderBottom: active ? '1px solid #00D4FF' : '1px solid transparent',
      paddingBottom: 2, transition: 'all 150ms',
    }),
    cta: {
      padding: '7px 16px',
      border: '1px solid rgba(0,212,255,0.55)',
      borderRadius: 2,
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 10, letterSpacing: '0.14em',
      color: '#00D4FF', textTransform: 'uppercase',
      fontWeight: 700, cursor: 'pointer',
      transition: 'all 150ms',
    },
  };

  return (
    <div style={headerStyles.wrapper}>
      <div style={headerStyles.statusBar}>
        <span style={headerStyles.statusItem}>System Status: <span style={headerStyles.statusVal}>Operational</span></span>
        <span style={headerStyles.statusItem}>// Hybrid Intel Active</span>
        <span style={{ ...headerStyles.statusItem, marginLeft: 'auto' }}>
          {new Date().toISOString().slice(0,10).replace(/-/g,'/')} // v4.7.1
        </span>
      </div>
      <nav style={headerStyles.nav}>
        <div style={headerStyles.logo} onClick={() => onNavigate && onNavigate('platform')}>
          <div style={headerStyles.logoMark}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" stroke="#00D4FF" strokeWidth="1.2"/>
              <circle cx="9" cy="9" r="2.5" fill="#00D4FF" opacity="0.7"/>
            </svg>
          </div>
          <div>
            <div style={headerStyles.logoText}>CentaurOps</div>
            <div style={headerStyles.logoSub}>AI Agents Platform</div>
          </div>
        </div>
        <div style={headerStyles.navLinks}>
          {navItems.map(item => (
            <div
              key={item.id}
              style={headerStyles.navLink(activePage === item.id)}
              onClick={() => onNavigate && onNavigate(item.id)}
            >
              {item.label}
            </div>
          ))}
          <div style={headerStyles.cta}
            onMouseEnter={e => { e.target.style.background = 'rgba(0,212,255,0.08)'; }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; }}>
            Contact Us
          </div>
        </div>
      </nav>
    </div>
  );
};

Object.assign(window, { WebHeader });
