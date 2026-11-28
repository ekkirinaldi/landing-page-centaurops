import { Link } from 'react-router-dom';
import { BrandMark } from './LandingHeader';
import s from './landing.module.css';

interface Props {
  onNav: (id: string) => void;
}

function SpiderMark() {
  return (
    <svg
      className={s.bwMark}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M24 12l7 10-7 15-7-15z" fill="currentColor" />
      <path d="M17 20L8 14 5 5M16 24L5 21 2 14M17 28L7 33 4 43M20 33L15 43M31 20l9-6 3-9M32 24l11-3 3-7M31 28l10 5 3 10M28 33l5 10" />
      <path d="M20 22l8 7m0-7-8 7" stroke="#0b0d13" />
    </svg>
  );
}

export function LandingFooter({ onNav }: Props) {
  return (
    <>
      <section className={`${s.section} ${s.sectionAlt}`} style={{ paddingBottom: 0 }}>
        <div className={s.wrap}>
          <Link to="/blackwidow" className={s.bw} data-reveal>
            <SpiderMark />
            <div>
              <div className={s.bwTag}>New from CentaurOps</div>
              <h3>BlackWidow — AI-powered red teaming</h3>
              <p>
                Map your attack surface, test it the way an adversary would, and see the evidence —
                for infrastructure, applications, and AI systems.
              </p>
            </div>
            <span className={s.bwGo}>
              Explore BlackWidow <span className={s.arrow}>→</span>
            </span>
          </Link>
        </div>
      </section>

      <section className={`${s.cta} ${s.sectionAlt}`} data-parallax>
        <div className={s.ctaRings} aria-hidden />
        <div className={s.ctaGlow} aria-hidden />
        <div className={s.wrap}>
          <div data-reveal>
            <div className={s.kicker}>Talk with us</div>
            <h2 className={s.ctaTitle}>Exploring any AI use cases?</h2>
            <p>
              Tell us what your sites already sense. We will show you what a perception layer can do
              with it.
            </p>
            <div className={s.ctaActions}>
              <a href="mailto:contact@centaurops.com" className={`${s.btn} ${s.btnPrimary}`}>
                Talk with us <span className={s.arrow}>→</span>
              </a>
              <Link to="/login" className={s.btn}>
                Launch platform
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <div className={s.footerRow}>
            <Link to="/" className={s.brand} aria-label="CentaurOps home">
              <BrandMark size={16} />
              <span className={s.brandName}>CentaurOps</span>
            </Link>
            <nav className={s.footerNav} aria-label="Footer">
              <button type="button" className={s.textLink} onClick={() => onNav('platform')}>
                Platform
              </button>
              <button type="button" className={s.textLink} onClick={() => onNav('portfolio')}>
                Deployments
              </button>
              <button type="button" className={s.textLink} onClick={() => onNav('usecases')}>
                Use cases
              </button>
              <Link to="/blackwidow" className={s.textLink}>
                BlackWidow · AI red teaming <span className={s.arrow}>→</span>
              </Link>
              <Link to="/login" className={s.textLink}>
                Platform sign in <span className={s.arrow}>→</span>
              </Link>
            </nav>
          </div>
          <div className={s.footerFine}>
            © {new Date().getFullYear()} CentaurOps ·{' '}
            <a href="https://vektor.international" target="_blank" rel="noopener">
              A Vektor company
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
