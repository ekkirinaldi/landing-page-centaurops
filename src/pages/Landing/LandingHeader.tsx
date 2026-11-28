import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import s from './landing.module.css';

interface Props {
  onNav: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'platform', label: 'Platform' },
  { id: 'how', label: 'How it works' },
  { id: 'portfolio', label: 'Deployments' },
  { id: 'usecases', label: 'Use cases' },
];

export function BrandMark({ size = 18 }: { size?: number }) {
  return (
    <span className={s.brandMark}>
      <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden>
        <path d="M9 2L16 6V12L9 16L2 12V6L9 2Z" stroke="#00D4FF" strokeWidth="1.2" />
        <circle cx="9" cy="9" r="2.5" fill="#00D4FF" opacity="0.7" />
      </svg>
    </span>
  );
}

export function LandingHeader({ onNav }: Props) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    onNav(id);
  };

  return (
    <header className={s.header} data-open={open ? '' : undefined}>
      <div className={`${s.wrap} ${s.headerInner}`}>
        <Link to="/" className={s.brand} aria-label="CentaurOps home">
          <BrandMark />
          <span>
            <span className={s.brandName}>CentaurOps</span>
            <span className={s.brandTag}>Physical Perception Layer</span>
          </span>
        </Link>

        <nav className={s.nav} id="landing-nav" aria-label="Main navigation">
          {NAV_ITEMS.map(item => (
            <button key={item.id} type="button" className={s.navLink} onClick={() => go(item.id)}>
              {item.label}
            </button>
          ))}
          <Link to="/blackwidow" className={s.navLink} onClick={() => setOpen(false)}>
            BlackWidow<span className={s.navNew}>New</span>
          </Link>
          <Link to="/login" className={s.signIn} onClick={() => setOpen(false)}>
            Sign in
          </Link>
        </nav>

        <button
          type="button"
          className={s.menuBtn}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="landing-nav"
          aria-expanded={open}
          onClick={() => setOpen(value => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
