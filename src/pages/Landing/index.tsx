import { useRef } from 'react';
import { LandingHeader } from './LandingHeader';
import { LandingHero } from './LandingHero';
import { LandingPlatform } from './LandingPlatform';
import { LandingPortfolio } from './LandingPortfolio';
import { LandingUseCases } from './LandingUseCases';
import { LandingFooter } from './LandingFooter';
import { useScrollEffects } from './motion';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicPageScroll } from '@/hooks/usePublicPageScroll';
import s from './landing.module.css';

export default function LandingPage() {
  usePublicPageScroll();
  usePageMeta({
    title: 'CentaurOps | Physical Perception Layer',
    description:
      'CentaurOps fuses CCTV vision, Wi-Fi CSI presence sensing, IoT telemetry and geospatial signals into one perception layer, then orchestrates AI agents to turn what your sites sense into operational action.',
    themeColor: '#050d1a',
  });

  const root = useRef<HTMLDivElement>(null);
  useScrollEffects(root);

  const scrollTo = (id: string) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div ref={root} className={s.root}>
      <div className={s.progress} aria-hidden />
      <LandingHeader onNav={scrollTo} />
      <main>
        <LandingHero onExplore={() => scrollTo('platform')} />
        <LandingPlatform />
        <LandingPortfolio />
        <LandingUseCases />
      </main>
      <LandingFooter onNav={scrollTo} />
    </div>
  );
}
