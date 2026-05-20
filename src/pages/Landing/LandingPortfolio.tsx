import { useState } from 'react';
import { landing } from './landingStyles';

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

  return (
    <section
      id="portfolio"
      style={{
        background: landing.bg,
        padding: '100px 32px',
        borderTop: '1px solid rgba(0,212,255,0.08)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div
          style={{
            fontFamily: landing.fontMono,
            fontSize: 10,
            letterSpacing: '0.28em',
            color: landing.cyan,
            textTransform: 'uppercase',
            marginBottom: 12,
            textAlign: 'center',
          }}
        >
          // Portfolio
        </div>
        <h2
          style={{
            fontFamily: landing.fontDisplay,
            fontSize: 'clamp(24px, 3.5vw, 42px)',
            fontWeight: 800,
            color: landing.text,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            textAlign: 'center',
            marginBottom: 12,
            lineHeight: 1.15,
          }}
        >
          See CentaurOps in Action
        </h2>
        <p
          style={{
            fontFamily: landing.fontBody,
            fontSize: 16,
            color: landing.muted,
            textAlign: 'center',
            marginBottom: 56,
            lineHeight: 1.5,
            maxWidth: 640,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Watch how our AI platform transforms operations — then explore command centers deployed across Indonesia.
        </p>

        <div style={{ maxWidth: 900, margin: '0 auto 64px' }}>
          <p
            style={{
              fontFamily: landing.fontMono,
              fontSize: 10,
              letterSpacing: '0.2em',
              color: landing.cyan,
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: 12,
            }}
          >
            // Demo Video
          </p>
          <div
            style={{
              position: 'relative',
              width: '100%',
              aspectRatio: '16 / 9',
              border: '1px solid rgba(0,212,255,0.25)',
              borderRadius: 2,
              overflow: 'hidden',
              background: landing.panel,
              boxShadow: '0 0 40px rgba(0,212,255,0.08)',
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${DEMO_VIDEO_ID}`}
              title="CentaurOps platform demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                border: 'none',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
          {PROJECTS.map(project => (
            <article key={project.id}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 12,
                  marginBottom: 16,
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    fontFamily: landing.fontMono,
                    fontSize: 10,
                    color: landing.cyan,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    border: '1px solid rgba(0,212,255,0.35)',
                    borderRadius: 2,
                    padding: '3px 8px',
                  }}
                >
                  {project.city}
                </span>
                <h3
                  style={{
                    fontFamily: landing.fontBody,
                    fontSize: 18,
                    fontWeight: 700,
                    color: landing.text,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    margin: 0,
                  }}
                >
                  {project.title}
                </h3>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 12,
                }}
              >
                {project.images.map(img => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setLightbox(img)}
                    style={{
                      padding: 0,
                      border: '1px solid rgba(0,212,255,0.15)',
                      borderRadius: 2,
                      overflow: 'hidden',
                      background: landing.panel,
                      cursor: 'pointer',
                      transition: 'border-color 200ms, box-shadow 200ms',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(0,212,255,0.45)';
                      e.currentTarget.style.boxShadow = '0 0 24px rgba(0,212,255,0.12)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'rgba(0,212,255,0.15)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: 220,
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(2,8,16,0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute',
              top: 24,
              right: 24,
              background: 'rgba(0,212,255,0.1)',
              border: '1px solid rgba(0,212,255,0.4)',
              borderRadius: 2,
              color: landing.cyan,
              fontFamily: landing.fontMono,
              fontSize: 12,
              padding: '8px 14px',
              cursor: 'pointer',
              letterSpacing: '0.1em',
            }}
          >
            CLOSE
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '100%',
              maxHeight: '90vh',
              objectFit: 'contain',
              border: '1px solid rgba(0,212,255,0.25)',
              borderRadius: 2,
            }}
          />
        </div>
      )}
    </section>
  );
}
