import { useEffect, useRef, useState } from 'react';
import { ScreenFrame } from './ScreenFrame';
import s from './landing.module.css';

const DEMO_VIDEO_ID = 'cTlKi55IYOE';

interface PortfolioProject {
  id: string;
  city: string;
  title: string;
  images: { src: string; alt: string }[];
}

const PROJECTS: PortfolioProject[] = [
  {
    id: 'bandung',
    city: 'Bandung',
    title: 'Bandung Command Center',
    images: [
      { src: '/portfolio/cc-bandung-1.png', alt: 'Bandung Command Center operations floor' },
      { src: '/portfolio/cc-bandung-2.png', alt: 'Bandung Command Center team and video wall' },
    ],
  },
  {
    id: 'ikn',
    city: 'IKN',
    title: 'Ibu Kota Nusantara Command Center',
    images: [
      { src: '/portfolio/cc-ikn-1.png', alt: 'IKN command center monitoring room' },
      { src: '/portfolio/cc-ikn-2.png', alt: 'IKN multi-screen surveillance wall' },
    ],
  },
  {
    id: 'palembang',
    city: 'Palembang',
    title: 'Palembang Command Center',
    images: [
      { src: '/portfolio/cc-palembang-1.png', alt: 'Palembang command center briefing' },
      { src: '/portfolio/cc-palembang-2.png', alt: 'Palembang command center video wall' },
    ],
  },
  {
    id: 'pmj',
    city: 'Jakarta',
    title: 'Polda Metro Jaya Command Center',
    images: [
      { src: '/portfolio/cc-pmj-1.png', alt: 'Polda Metro Jaya operations center' },
      { src: '/portfolio/cc-pmj-2.png', alt: 'Polda Metro Jaya integrated CCTV wall' },
    ],
  },
  {
    id: 'semarang',
    city: 'Semarang',
    title: 'Semarang ATCS Command Center',
    images: [
      { src: '/portfolio/cc-semarang-1.png', alt: 'Semarang traffic control video wall' },
      { src: '/portfolio/cc-semarang-2.png', alt: 'Semarang Diskominfo command center' },
    ],
  },
];

export function LandingPortfolio() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [edge, setEdge] = useState<'start' | 'middle' | 'end'>('start');
  const rail = useRef<HTMLDivElement>(null);

  // Close the lightbox on Escape.
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const onRailScroll = () => {
    const node = rail.current;
    if (!node) return;
    const max = node.scrollWidth - node.clientWidth;
    setEdge(node.scrollLeft <= 4 ? 'start' : node.scrollLeft >= max - 4 ? 'end' : 'middle');
  };

  const slide = (direction: 1 | -1) => {
    const node = rail.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>('article');
    const step = card ? card.offsetWidth + 20 : node.clientWidth * 0.8;
    node.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <>
    <section id="portfolio" className={s.deploy} data-parallax>
      <div
        className={s.deployBg}
        style={{ backgroundImage: 'url(/portfolio/cc-semarang-1.png)' }}
        aria-hidden
      />
      <div className={s.deployShade} aria-hidden />

      <div className={s.wrap}>
        <div className={`${s.head} ${s.headCenter}`} data-reveal>
          <div className={s.kicker}>Deployments</div>
          <h2 className={s.h2}>
            See CentaurOps <em>in action.</em>
          </h2>
          <p className={s.lede}>
            Watch the perception layer in production — then explore command centers deployed across
            Indonesia.
          </p>
        </div>

        <div className={s.video} data-reveal="zoom">
          <ScreenFrame url="CentaurOps — AI agent for command center · demo">
            <div className={s.videoBody}>
              <iframe
                src={`https://www.youtube.com/embed/${DEMO_VIDEO_ID}`}
                title="CentaurOps platform demo"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </ScreenFrame>
        </div>

        <div className={s.railHead} data-reveal>
          <div className={s.railTitle}>
            {String(PROJECTS.length).padStart(2, '0')} command centers · Indonesia
          </div>
          <div className={s.arrows}>
            <button
              type="button"
              className={s.arrowBtn}
              aria-label="Previous deployment"
              disabled={edge === 'start'}
              onClick={() => slide(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className={s.arrowBtn}
              aria-label="Next deployment"
              disabled={edge === 'end'}
              onClick={() => slide(1)}
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className={s.rail} ref={rail} onScroll={onRailScroll} data-reveal>
        {PROJECTS.map((project, i) => (
          <article key={project.id} className={s.site}>
            <div className={s.siteImgs}>
              {project.images.map(img => (
                <button
                  key={img.src}
                  type="button"
                  className={s.shot}
                  aria-label={`Enlarge photo: ${img.alt}`}
                  onClick={() => setLightbox(img)}
                >
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </button>
              ))}
            </div>
            <div className={s.siteMeta}>
              <span className={s.siteCity}>{project.city}</span>
              <h3>{project.title}</h3>
              <span className={s.siteIdx}>
                {String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>

      {/* Outside the section: it isolates its own stacking context, which would
          put the fixed header on top of the photo. */}
      {lightbox && (
        <div
          className={s.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
        >
          <button type="button" className={s.lightboxClose} aria-label="Close photo">
            ×
          </button>
          <img src={lightbox.src} alt={lightbox.alt} />
        </div>
      )}
    </>
  );
}
