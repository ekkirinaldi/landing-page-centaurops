import { useState } from 'react';
import { Link } from 'react-router-dom';
import s from './blackwidow.module.css';

const links = [
  { href: "#capabilities", label: "Capabilities" },
  { href: "#workflow", label: "How it works" },
  { href: "#teams", label: "Who it's for" },
  { href: "#responsible", label: "Responsible use" },
];

export function SpiderMark() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M24 12l7 10-7 15-7-15z" fill="currentColor" />
      <path d="M17 20L8 14 5 5M16 24L5 21 2 14M17 28L7 33 4 43M20 33L15 43M31 20l9-6 3-9M32 24l11-3 3-7M31 28l10 5 3 10M28 33l5 10" />
      <path d="M20 22l8 7m0-7-8 7" stroke="#090b10" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={s.top}>
      <div className={`${s.wrap} ${s.nav}`}>
        <a className={s.brand} href="#main" aria-label="CentaurOps BlackWidow home">
          <SpiderMark />
          <span>
            <small>Centaurops</small>
            <strong>BlackWidow</strong>
          </span>
        </a>
        <nav
          className={`${s.links} ${open ? s.open : ""}`}
          id="navlinks"
          aria-label="Main navigation"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <Link to="/" onClick={() => setOpen(false)}>
            CentaurOps <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <button type="button" className={`${s.btn} ${s.primary}`} data-demo>
          Request a demo <span aria-hidden="true">↗</span>
        </button>
        <button
          type="button"
          className={`${s.btn} ${s.menu}`}
          aria-controls="navlinks"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          Menu
        </button>
      </div>
    </header>
  );
}
