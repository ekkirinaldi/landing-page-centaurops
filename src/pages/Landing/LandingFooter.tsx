import { Link } from 'react-router-dom';
import { landing } from './landingStyles';

export function LandingFooter() {
  return (
    <footer style={{
      background: landing.bgDeep,
      borderTop: '1px solid rgba(0,212,255,0.1)',
      padding: '40px 32px 28px',
    }}>
      <div style={{
        maxWidth: 1100, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, border: '1.5px solid rgba(0,212,255,0.5)', borderRadius: 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" stroke="#00D4FF" strokeWidth="1.2" />
            </svg>
          </div>
          <span style={{ fontFamily: landing.fontMono, fontSize: 12, letterSpacing: '0.18em', color: landing.muted, textTransform: 'uppercase' }}>
            CentaurOps
          </span>
        </div>
        <Link to="/blackwidow" style={{ fontFamily: landing.fontMono, fontSize: 10, color: landing.cyan, textDecoration: 'none', letterSpacing: '0.1em' }}>
          BlackWidow · AI red teaming →
        </Link>
        <Link to="/login" style={{ fontFamily: landing.fontMono, fontSize: 10, color: landing.cyan, textDecoration: 'none', letterSpacing: '0.1em' }}>
          Platform sign in →
        </Link>
        <div style={{ fontFamily: landing.fontMono, fontSize: 9, color: landing.dim, letterSpacing: '0.1em' }}>
          © {new Date().getFullYear()} CentaurOps ·{' '}
          <a href="https://vektor.international" target="_blank" rel="noopener" style={{ color: landing.dim, textDecoration: 'none' }}>
            A Vektor company
          </a>
        </div>
      </div>
    </footer>
  );
}
