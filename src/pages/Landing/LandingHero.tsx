import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ScreenFrame } from './ScreenFrame';
import { useCountUp, useInView } from './motion';
import s from './landing.module.css';

interface Props {
  onExplore: () => void;
}

const TITLE: { word: string; accent?: boolean }[] = [
  { word: 'Perceive' },
  { word: 'the' },
  { word: 'physical', accent: true },
  { word: 'world.', accent: true },
];

const SIGNALS = [
  'CCTV vision',
  'Wi-Fi CSI sensing',
  'IoT telemetry',
  'Geospatial signals',
  '3D spatial twin',
  'AI agent orchestration',
  'Predictive maintenance',
  'Energy optimization',
  'ESG & compliance',
];

/** Figures taken from what this page itself lists: deployments, signals, modules, sectors. */
const STATS = [
  { value: 5, label: 'Command centers deployed in Indonesia' },
  { value: 4, label: 'Signal sources fused into one layer' },
  { value: 9, label: 'Platform capabilities' },
  { value: 4, label: 'Industries served' },
];

function Stat({ value, label, index }: { value: number; label: string; index: number }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const shown = useCountUp(value, inView);
  return (
    <div ref={ref} className={s.stat} data-reveal style={{ '--d': index } as CSSProperties}>
      <div className={s.statNum}>{String(shown).padStart(2, '0')}</div>
      <div className={s.statLabel}>{label}</div>
    </div>
  );
}

export function LandingHero({ onExplore }: Props) {
  return (
    <>
      <section id="hero" className={s.hero} data-parallax>
        <div className={s.heroMedia} aria-hidden>
          <video
            autoPlay
            muted
            loop
            playsInline
            src="https://centaurops.s3.ap-southeast-2.amazonaws.com/background-new.mov"
          />
        </div>
        <div className={s.heroShade} aria-hidden />
        <div className={s.heroGrid} aria-hidden />

        <div className={s.heroInner}>
          <div className={s.eyebrow}>
            <span className={s.liveDot} />
            Physical perception layer
          </div>
          <h1 className={s.heroTitle}>
            {TITLE.map((part, i) => (
              <span
                key={part.word}
                className={part.accent ? s.accent : undefined}
                style={{ '--i': i } as CSSProperties}
              >
                {part.word}
                {i < TITLE.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>
          <p className={s.heroLead}>
            CentaurOps fuses CCTV vision, Wi-Fi CSI presence sensing, IoT telemetry, and geospatial
            signals into one perception layer — then orchestrates AI agents to turn what your sites
            sense into operational action.
          </p>
          <div className={s.heroActions}>
            <Link to="/login" className={`${s.btn} ${s.btnPrimary}`}>
              Launch platform <span className={s.arrow}>→</span>
            </Link>
            <button type="button" className={s.btn} onClick={onExplore}>
              See what we sense
            </button>
          </div>
        </div>

        <div className={s.heroStage} data-parallax>
          <span className={`${s.chip} ${s.chip1}`}>
            <i />
            CCTV vision
          </span>
          <span className={`${s.chip} ${s.chip2}`}>
            <i />
            Wi-Fi CSI presence
          </span>
          <span className={`${s.chip} ${s.chip3}`}>
            <i />
            IoT telemetry
          </span>
          <span className={`${s.chip} ${s.chip4}`}>
            <i />
            Geospatial signals
          </span>
          <div className={s.heroConsole}>
            <ScreenFrame url="centaurops.com/overview/command-center" scan>
              <div className={s.frameBody}>
                <img
                  src="/landing/screen-command-center.webp"
                  alt="CentaurOps command center: portfolio KPIs, a live 3D map, AI briefing and anomaly feed"
                  width={1464}
                  height={812}
                />
              </div>
            </ScreenFrame>
          </div>
        </div>
      </section>

      <div className={s.marquee} aria-hidden>
        <div className={s.marqueeTrack}>
          {[...SIGNALS, ...SIGNALS].map((signal, i) => (
            <span key={i}>{signal}</span>
          ))}
        </div>
      </div>

      <section className={s.section} style={{ paddingBottom: 0 }}>
        <div className={s.wrap}>
          <div className={s.stats}>
            {STATS.map((stat, i) => (
              <Stat key={stat.label} value={stat.value} label={stat.label} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
