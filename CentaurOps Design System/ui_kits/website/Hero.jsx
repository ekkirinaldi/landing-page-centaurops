// CentaurOps Website — Hero Component

const WebHero = ({ onCTA }) => {
  const [hovered, setHovered] = React.useState(null);

  const s = {
    section: {
      position: 'relative', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', background: '#050D1A',
    },
    video: {
      position: 'absolute', inset: 0, width: '100%', height: '100%',
      objectFit: 'cover', opacity: 0.45, pointerEvents: 'none',
    },
    overlay: {
      position: 'absolute', inset: 0,
      background: 'linear-gradient(to bottom, rgba(5,13,26,0.3) 0%, rgba(5,13,26,0.5) 60%, #050D1A 100%)',
    },
    grid: {
      position: 'absolute', inset: 0,
      backgroundImage: 'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
      backgroundSize: '60px 60px',
    },
    content: {
      position: 'relative', zIndex: 2, textAlign: 'center',
      maxWidth: 820, padding: '0 32px',
    },
    eyebrow: {
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 11, letterSpacing: '0.3em', color: '#00D4FF',
      textTransform: 'uppercase', marginBottom: 20,
    },
    h1: {
      fontFamily: "'Orbitron', sans-serif",
      fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900,
      color: '#E0F4FF', letterSpacing: '0.05em',
      textTransform: 'uppercase', lineHeight: 1.05,
      marginBottom: 24, margin: '0 0 24px',
    },
    sub: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 18, color: '#7ABBD0', lineHeight: 1.6,
      maxWidth: 580, margin: '0 auto 40px',
    },
    ctaRow: { display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' },
    ctaPrimary: {
      padding: '13px 32px',
      background: '#00D4FF', color: '#020810',
      border: '1px solid #00D4FF', borderRadius: 2,
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 14, fontWeight: 700, letterSpacing: '0.14em',
      textTransform: 'uppercase', cursor: 'pointer',
      boxShadow: '0 0 20px rgba(0,212,255,0.4)',
      transition: 'all 150ms',
    },
    ctaOutline: {
      padding: '13px 32px',
      background: 'transparent', color: '#00D4FF',
      border: '1px solid rgba(0,212,255,0.5)', borderRadius: 2,
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 14, fontWeight: 700, letterSpacing: '0.14em',
      textTransform: 'uppercase', cursor: 'pointer',
      transition: 'all 150ms',
    },
    scrollHint: {
      position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 9, color: '#3A5470', letterSpacing: '0.2em',
      textTransform: 'uppercase', zIndex: 2,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
    },
  };

  return (
    <section style={s.section} id="hero">
      <video style={s.video} autoPlay muted loop playsInline
        src="https://centaurops.s3.ap-southeast-2.amazonaws.com/background-new.mov" />
      <div style={s.overlay}></div>
      <div style={s.grid}></div>
      <div style={s.content}>
        <div style={s.eyebrow}>// AI Agents &amp; Automations Platform</div>
        <h1 style={s.h1}>Build the Future<br />of Operations</h1>
        <p style={s.sub}>
          Integrate AI agents with your data and IoT devices to automate operations across government, enterprise, and smart city environments.
        </p>
        <div style={s.ctaRow}>
          <button style={hovered === 'primary'
            ? {...s.ctaPrimary, background: '#33D8FF', boxShadow: '0 0 28px rgba(0,212,255,0.6)'}
            : s.ctaPrimary}
            onMouseEnter={() => setHovered('primary')}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onCTA && onCTA('contact')}>
            Contact Us
          </button>
          <button style={hovered === 'outline'
            ? {...s.ctaOutline, background: 'rgba(0,212,255,0.08)', borderColor: 'rgba(0,212,255,0.8)'}
            : s.ctaOutline}
            onMouseEnter={() => setHovered('outline')}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onCTA && onCTA('onebattle')}>
            View OneBattle
          </button>
        </div>
      </div>
      <div style={s.scrollHint}>
        <span>Scroll to explore</span>
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path d="M1 1l6 6 6-6" stroke="#3A5470" strokeWidth="1.5"/>
        </svg>
      </div>
    </section>
  );
};

Object.assign(window, { WebHero });
