import { useState } from 'react';
import { landing } from './landingStyles';

const FEATURES = [
  {
    title: '3D Spatial Twin',
    desc: 'A live Mapbox-driven twin of every campus, tower, and zone — the canvas where every sensor stream, asset, and AI agent is grounded in real-world geometry. Pan from portfolio to floor in one continuous surface.',
    image: '/portfolio/cc-semarang-1.png',
    accent: 'linear-gradient(135deg, rgba(0,80,120,0.75) 0%, rgba(5,13,26,0.92) 100%)',
  },
  {
    title: 'Video Intelligence',
    desc: 'CCTV streams become structured signal: people counting, trajectory flow, dwell heatmaps, and product or asset ranking. Turn every existing camera into a perception node without ripping out hardware.',
    image: '/portfolio/cc-semarang-2.png',
    accent: 'linear-gradient(135deg, rgba(140,60,40,0.6) 0%, rgba(5,13,26,0.92) 100%)',
  },
  {
    title: 'Space Reader',
    desc: 'Wi-Fi CSI sensing detects presence, occupancy, and motion through walls — no cameras, no wearables, no privacy trade-off. The ambient signal already in your building becomes a continuous occupancy feed.',
    image: '/portfolio/cc-pmj-2.png',
    accent: 'linear-gradient(135deg, rgba(60,40,140,0.6) 0%, rgba(5,13,26,0.92) 100%)',
  },
  {
    title: 'Portfolio Command Center',
    desc: 'Executive KPIs, live energy curves, incident queues, and AI agent activity unified across every site. One pane to triage, dispatch, and report — without hopping between vendor consoles.',
    image: '/portfolio/cc-ikn-2.png',
    accent: 'linear-gradient(135deg, rgba(0,100,140,0.7) 0%, rgba(5,13,26,0.92) 100%)',
  },
  {
    title: 'AI Agent Orchestration',
    desc: 'Deploy specialist agents for HVAC tuning, security triage, incident routing, and citizen-service workflows. Each agent operates on the perception layer with measurable resolution rates and human-in-the-loop checkpoints.',
    image: '/portfolio/cc-pmj-1.png',
    accent: 'linear-gradient(135deg, rgba(40,90,160,0.6) 0%, rgba(5,13,26,0.92) 100%)',
  },
  {
    title: 'Predictive Maintenance',
    desc: 'Condition-based alerts anchored to assets, floors, and zones inside the spatial twin. Failure signatures from sensor fusion convert into work orders before SLAs slip.',
    image: '/portfolio/cc-bandung-2.png',
    accent: 'linear-gradient(135deg, rgba(180,90,20,0.55) 0%, rgba(5,13,26,0.92) 100%)',
  },
  {
    title: 'Energy Optimization',
    desc: 'Occupancy-aware load profiles, peak-shaving recommendations, and scenario simulation per building. Cut consumption without sacrificing comfort — driven by what the perception layer actually observes, not static schedules.',
    image: '/portfolio/cc-palembang-1.png',
    accent: 'linear-gradient(135deg, rgba(20,120,80,0.6) 0%, rgba(5,13,26,0.92) 100%)',
  },
  {
    title: 'ESG & Compliance',
    desc: 'Auditable carbon, water, and occupancy reporting wired to the same signals that run your operations. One source of truth for portfolio governance, investor disclosure, and regulator submissions.',
    image: '/portfolio/cc-bandung-1.png',
    accent: 'linear-gradient(135deg, rgba(0,140,110,0.55) 0%, rgba(5,13,26,0.92) 100%)',
  },
] as const;

export function LandingFeatures() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="features" style={{
      background: landing.bg, padding: '100px 32px',
      borderTop: '1px solid rgba(0,212,255,0.08)',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ fontFamily: landing.fontMono, fontSize: 10, letterSpacing: '0.28em', color: landing.cyan, textTransform: 'uppercase', marginBottom: 12, textAlign: 'center' }}>
          // Core Capabilities
        </div>
        <h2 style={{
          fontFamily: landing.fontDisplay,
          fontSize: 'clamp(24px, 3.5vw, 42px)', fontWeight: 800,
          color: landing.text, textTransform: 'uppercase', letterSpacing: '0.06em',
          textAlign: 'center', marginBottom: 64, lineHeight: 1.15,
        }}>
          A Perception Layer<br />For Physical Operations
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {FEATURES.map((f, i) => {
            const isHovered = hovered === i;
            return (
              <div
                key={f.title}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: 2,
                  minHeight: 260,
                  border: `1px solid ${isHovered ? 'rgba(0,212,255,0.45)' : 'rgba(0,212,255,0.15)'}`,
                  transition: 'border-color 200ms, box-shadow 200ms',
                  boxShadow: isHovered ? '0 8px 32px rgba(0,212,255,0.12)' : 'none',
                }}
              >
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `${f.accent}, url(${f.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: isHovered ? 'scale(1.04)' : 'scale(1)',
                    transition: 'transform 400ms ease',
                  }}
                />
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(2,8,16,0.97) 0%, rgba(5,13,26,0.75) 45%, rgba(5,13,26,0.35) 100%)',
                  }}
                />
                <div style={{ position: 'relative', zIndex: 1, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: 260 }}>
                  <div style={{ fontFamily: landing.fontBody, fontSize: 15, fontWeight: 700, letterSpacing: '0.06em', color: landing.text, textTransform: 'uppercase', marginBottom: 8 }}>
                    {f.title}
                  </div>
                  <div style={{ fontFamily: landing.fontBody, fontSize: 14, color: landing.muted, lineHeight: 1.55 }}>{f.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
