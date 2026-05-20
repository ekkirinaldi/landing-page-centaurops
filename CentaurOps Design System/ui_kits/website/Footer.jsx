// CentaurOps Website — Products + Footer Components

const WebProducts = ({ onViewProduct }) => {
  const s = {
    section: {
      background: '#050D1A', padding: '80px 32px 100px',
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
      fontSize: 'clamp(22px, 3vw, 38px)', fontWeight: 800,
      color: '#E0F4FF', textTransform: 'uppercase', letterSpacing: '0.06em',
      textAlign: 'center', marginBottom: 12,
    },
    sub: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 16, color: '#7ABBD0', textAlign: 'center', marginBottom: 56,
    },
    card: {
      background: '#0A1628',
      border: '1px solid rgba(0,212,255,0.2)',
      borderRadius: 2,
      overflow: 'hidden',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 0,
      maxWidth: 900,
      margin: '0 auto',
      boxShadow: '0 0 40px rgba(0,212,255,0.08)',
    },
    imgPane: {
      background: '#020810',
      minHeight: 260,
      overflow: 'hidden',
      position: 'relative',
    },
    img: { width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 },
    textPane: { padding: '40px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
    tag: {
      display: 'inline-block',
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 9, letterSpacing: '0.2em', color: '#00D4FF',
      border: '1px solid rgba(0,212,255,0.3)',
      borderRadius: 2, padding: '3px 8px',
      textTransform: 'uppercase', marginBottom: 16,
    },
    title: {
      fontFamily: "'Orbitron', sans-serif",
      fontSize: 22, fontWeight: 800,
      color: '#E0F4FF', textTransform: 'uppercase', letterSpacing: '0.06em',
      marginBottom: 14,
    },
    desc: {
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 14, color: '#7ABBD0', lineHeight: 1.6, marginBottom: 28,
    },
    btn: {
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '9px 20px',
      border: '1px solid rgba(0,212,255,0.5)', borderRadius: 2,
      fontFamily: "'Rajdhani', sans-serif",
      fontSize: 12, fontWeight: 700, letterSpacing: '0.14em',
      color: '#00D4FF', textTransform: 'uppercase', cursor: 'pointer',
      background: 'transparent', transition: 'all 150ms',
    },
  };

  return (
    <section style={s.section} id="products">
      <div style={s.inner}>
        <div style={s.eyebrow}>// Our Products</div>
        <h2 style={s.heading}>Purpose-Built AI Solutions</h2>
        <p style={s.sub}>For mission-critical operations</p>
        <div style={s.card}>
          <div style={s.imgPane}>
            <img src="../../assets/onebattle.png" alt="OneBattle UI" style={s.img} />
            <div style={{position:'absolute',inset:0,background:'linear-gradient(90deg,transparent,rgba(10,22,40,0.4))'}}></div>
          </div>
          <div style={s.textPane}>
            <span style={s.tag}>Defense &amp; Security</span>
            <div style={s.title}>CentaurOps<br />OneBattle</div>
            <p style={s.desc}>
              Intelligent Battle Management System powered by Ontology-Customizable Multi-Agent Planning. Bridging human expertise and machine precision for next-generation command &amp; control.
            </p>
            <button style={s.btn}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,212,255,0.08)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              onClick={() => onViewProduct && onViewProduct('onebattle')}>
              Learn More →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const WebFooter = () => {
  const s = {
    footer: {
      background: '#020810',
      borderTop: '1px solid rgba(0,212,255,0.1)',
      padding: '40px 32px 28px',
    },
    inner: {
      maxWidth: 1100, margin: '0 auto',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: 20,
    },
    logo: { display: 'flex', alignItems: 'center', gap: 10 },
    logoMark: {
      width: 28, height: 28,
      border: '1.5px solid rgba(0,212,255,0.5)', borderRadius: 2,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    logoText: {
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 12, letterSpacing: '0.18em', color: '#7ABBD0',
      textTransform: 'uppercase',
    },
    copy: {
      fontFamily: "'Share Tech Mono', monospace",
      fontSize: 9, color: '#3A5470', letterSpacing: '0.1em',
    },
  };

  return (
    <footer style={s.footer}>
      <div style={s.inner}>
        <div style={s.logo}>
          <div style={s.logoMark}>
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" stroke="#00D4FF" strokeWidth="1.2"/>
              <circle cx="9" cy="9" r="2.5" fill="#00D4FF" opacity="0.5"/>
            </svg>
          </div>
          <div style={s.logoText}>CentaurOps</div>
        </div>
        <div style={s.copy}>© 2025 @ CentaurOps, all rights reserved</div>
      </div>
    </footer>
  );
};

Object.assign(window, { WebProducts, WebFooter });
