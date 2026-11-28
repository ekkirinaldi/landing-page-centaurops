import { Link } from 'react-router-dom';
import { landing } from './landingStyles';

interface Props {
  onNav: (id: string) => void;
}

export function LandingHeader({ onNav }: Props) {
  const navItems = [
    { id: 'features', label: 'Platform' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'usecases', label: 'Use Cases' },
  ];

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
      <div style={{
        background: 'rgba(2,8,16,0.95)',
        borderBottom: '1px solid rgba(0,212,255,0.08)',
        padding: '3px 32px',
        display: 'flex', alignItems: 'center', gap: 20,
        fontFamily: landing.fontMono, fontSize: 9, letterSpacing: '0.12em',
      }}>
        <span style={{ color: landing.dim }}>System Status: <span style={{ color: landing.cyan }}>Operational</span></span>
        <span style={{ color: landing.dim }}>// Physical Perception Layer · Online</span>
      </div>
      <nav style={{
        background: 'rgba(5,13,26,0.92)',
        borderBottom: '1px solid rgba(0,212,255,0.15)',
        padding: '0 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 56, backdropFilter: 'blur(12px)',
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32, border: '1.5px solid #00D4FF', borderRadius: 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 10px rgba(0,212,255,0.4)',
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" stroke="#00D4FF" strokeWidth="1.2" />
              <circle cx="9" cy="9" r="2.5" fill="#00D4FF" opacity="0.7" />
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: landing.fontMono, fontSize: 13, letterSpacing: '0.2em', color: landing.text, textTransform: 'uppercase', fontWeight: 700 }}>CentaurOps</div>
            <div style={{ fontSize: 8, color: landing.cyan, letterSpacing: '0.2em' }}>Physical Perception Layer</div>
          </div>
        </Link>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {navItems.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNav(item.id)}
              style={{
                fontFamily: landing.fontMono, fontSize: 11, letterSpacing: '0.14em',
                color: landing.muted, textTransform: 'uppercase', cursor: 'pointer',
                background: 'none', border: 'none', paddingBottom: 2,
              }}
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/blackwidow"
            style={{
              fontFamily: landing.fontMono, fontSize: 11, letterSpacing: '0.14em',
              color: landing.muted, textTransform: 'uppercase', textDecoration: 'none',
              paddingBottom: 2,
            }}
          >
            BlackWidow
          </Link>
          <Link
            to="/login"
            style={{
              padding: '7px 16px',
              border: '1px solid rgba(0,212,255,0.55)',
              borderRadius: 2,
              fontFamily: landing.fontMono,
              fontSize: 10, letterSpacing: '0.14em',
              color: landing.cyan, textTransform: 'uppercase',
              fontWeight: 700, textDecoration: 'none',
            }}
          >
            Sign in
          </Link>
        </div>
      </nav>
    </div>
  );
}
