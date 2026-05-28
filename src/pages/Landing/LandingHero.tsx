import { Link } from 'react-router-dom';
import { useState } from 'react';
import { landing } from './landingStyles';

interface Props {
  onExplore: () => void;
}

export function LandingHero({ onExplore }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="hero" style={{
      position: 'relative', minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', background: landing.bg,
    }}>
      <video
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45, pointerEvents: 'none' }}
        autoPlay muted loop playsInline
        src="https://centaurops.s3.ap-southeast-2.amazonaws.com/background-new.mov"
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(5,13,26,0.3) 0%, rgba(5,13,26,0.5) 60%, #050D1A 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 820, padding: '0 32px' }}>
        <div style={{ fontFamily: landing.fontMono, fontSize: 11, letterSpacing: '0.3em', color: landing.cyan, textTransform: 'uppercase', marginBottom: 20 }}>
          // CentaurOps · Physical Perception Layer
        </div>
        <h1 style={{
          fontFamily: landing.fontDisplay,
          fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900,
          color: landing.text, letterSpacing: '0.05em',
          textTransform: 'uppercase', lineHeight: 1.05, margin: '0 0 24px',
        }}>
          Perceive The<br />Physical World
        </h1>
        <p style={{
          fontFamily: landing.fontBody, fontSize: 18, color: landing.muted, lineHeight: 1.6,
          maxWidth: 580, margin: '0 auto 40px',
        }}>
          CentaurOps fuses CCTV vision, Wi-Fi CSI presence sensing, IoT telemetry, and geospatial signals into one perception layer — then orchestrates AI agents to turn what your sites sense into operational action.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/login"
            onMouseEnter={() => setHovered('primary')}
            onMouseLeave={() => setHovered(null)}
            style={{
              padding: '13px 32px',
              background: hovered === 'primary' ? '#33D8FF' : landing.cyan,
              color: '#020810',
              border: `1px solid ${landing.cyan}`,
              borderRadius: 2,
              fontFamily: landing.fontBody,
              fontSize: 14, fontWeight: 700, letterSpacing: '0.14em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              boxShadow: hovered === 'primary' ? '0 0 28px rgba(0,212,255,0.6)' : '0 0 20px rgba(0,212,255,0.4)',
            }}
          >
            Launch platform
          </Link>
          <button
            type="button"
            onClick={onExplore}
            onMouseEnter={() => setHovered('outline')}
            onMouseLeave={() => setHovered(null)}
            style={{
              padding: '13px 32px',
              background: hovered === 'outline' ? 'rgba(0,212,255,0.08)' : 'transparent',
              color: landing.cyan,
              border: `1px solid ${hovered === 'outline' ? 'rgba(0,212,255,0.8)' : 'rgba(0,212,255,0.5)'}`,
              borderRadius: 2,
              fontFamily: landing.fontBody,
              fontSize: 14, fontWeight: 700, letterSpacing: '0.14em',
              textTransform: 'uppercase', cursor: 'pointer',
            }}
          >
            See what we sense
          </button>
        </div>
      </div>
    </section>
  );
}
