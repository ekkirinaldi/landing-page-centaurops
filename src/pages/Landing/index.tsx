import { LandingHeader } from './LandingHeader';
import { LandingHero } from './LandingHero';
import { LandingFeatures } from './LandingFeatures';
import { LandingPortfolio } from './LandingPortfolio';
import { LandingUseCases } from './LandingUseCases';
import { LandingFooter } from './LandingFooter';
import { landing } from './landingStyles';
import { usePublicPageScroll } from '@/hooks/usePublicPageScroll';

export default function LandingPage() {
  usePublicPageScroll();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ background: landing.bg, color: landing.text, minHeight: '100vh', width: '100%' }}>
      <LandingHeader onNav={scrollTo} />
      <div style={{ paddingTop: 82 }}>
        <LandingHero onExplore={() => scrollTo('features')} />
        <LandingFeatures />
        <LandingPortfolio />
        <LandingUseCases />
        <LandingFooter />
      </div>
    </div>
  );
}
