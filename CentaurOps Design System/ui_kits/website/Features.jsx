// CentaurOps Website — Features Grid Component

const FEATURES = [
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="13" y2="13"/></svg>,
    title: 'Manage Knowledge Effectively',
    desc: 'Centralize and query enterprise knowledge across departments at scale.',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="1"/><polyline points="9 9 9 15"/><polyline points="12 6 12 15"/><polyline points="15 11 15 15"/></svg>,
    title: 'Automate Reporting',
    desc: 'AI-generated reports save minutes and hours of manual work.',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    title: 'Automate Dispatching',
    desc: 'Route citizen requests and emergencies to the right departments automatically.',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    title: 'Generate Insights',
    desc: 'Ask CentaurOps to generate stakeholder insights on demand, in seconds.',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>,
    title: 'Integrate with Any System',
    desc: 'IoT, sensors, websockets, MQTT, REST — connect any data source.',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
    title: 'Access Anywhere',
    desc: 'Slack, WhatsApp, Telegram, Discord — CentaurOps meets you where you are.',
  },
];

const WebFeatures = () => {
  const [hovered, setHovered] = React.useState(null);

  const s = {
    section: {
      background: '#050D1A', padding: '100px 32px',
      borderTop: '1px solid rgba(0,212,255,0.08)',
    },
    inner: { maxWidth: 1100, margin: '0 auto' },
    eyebrow: {
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 10, letterSpacing: '0.28em', color: '#00D4FF',
      textTransform: 'uppercase', marginBottom: 12, textAlign: 'center',
    },
    heading: {
      fontFamily: "'Orbitron', sans-serif",
      fontSize: 'clamp(24px, 3.5vw, 42px)', fontWeight: 800,
      color: '#E0F4FF', textTransform: 'uppercase', letterSpacing: '0.06em',
      textAlign: 'center', marginBottom: 64, lineHeight: 1.15,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: 16,
    },
    card: (active) => ({
      background: active ? 'rgba(0,212,255,0.06)' : '#0A1628',
      border: `1px solid ${active ? 'rgba(0,212,255,0.4)' : 'rgba(0,212,255,0.12)'}`,
      borderRadius: 2,
      padding: '24px 24px',
      transition: 'all 200ms ease-in-out',
      boxShadow: active ? '0 0 20px rgba(0,212,255,0.1)' : 'none',
      cursor: 'default',
    }),
    iconBox: {
      width: 44, height: 44,
      background: 'rgba(0,212,255,0.08)',
      border: '1px solid rgba(0,212,255,0.2)',
      borderRadius: 2,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      marginBottom: 16,
    },
    cardTitle: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 15, fontWeight: 700, letterSpacing: '0.06em',
      color: '#E0F4FF', textTransform: 'uppercase', marginBottom: 8,
    },
    cardDesc: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 14, color: '#7ABBD0', lineHeight: 1.55,
    },
  };

  return (
    <section style={s.section} id="features">
      <div style={s.inner}>
        <div style={s.eyebrow}>// Core Capabilities</div>
        <h2 style={s.heading}>Purpose-Built for<br />Mission-Critical Ops</h2>
        <div style={s.grid}>
          {FEATURES.map((f, i) => (
            <div key={i} style={s.card(hovered === i)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}>
              <div style={s.iconBox}>{f.icon}</div>
              <div style={s.cardTitle}>{f.title}</div>
              <div style={s.cardDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { WebFeatures });
