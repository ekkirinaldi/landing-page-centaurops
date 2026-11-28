import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import {
  Activity,
  Bot,
  Cpu,
  Leaf,
  Radar,
  Wifi,
  Workflow,
} from 'lucide-react';
import { ScreenFrame } from './ScreenFrame';
import { useInView, useTilt } from './motion';
import s from './landing.module.css';

interface Slide {
  id: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  url: string;
}

/** Each slide is a real screen from the platform. */
const SLIDES: Slide[] = [
  {
    id: 'command-center',
    title: 'Portfolio Command Center',
    desc: 'Executive KPIs, live energy curves, incident queues, and AI agent activity unified across every site. One pane to triage, dispatch, and report — without hopping between vendor consoles.',
    image: '/landing/screen-command-center.webp',
    alt: 'Command center dashboard with portfolio KPIs, 3D map, AI morning briefing and analytics',
    url: 'centaurops.com/overview/command-center',
  },
  {
    id: 'spatial-twin',
    title: '3D Spatial Twin',
    desc: 'A live Mapbox-driven twin of every campus, tower, and zone — the canvas where every sensor stream, asset, and AI agent is grounded in real-world geometry. Pan from portfolio to floor in one continuous surface.',
    image: '/landing/screen-spatial-twin.webp',
    alt: '3D spatial twin of a city district with building status markers and data layers',
    url: 'centaurops.com/overview/spatial-twin',
  },
  {
    id: 'video',
    title: 'Video Intelligence',
    desc: 'CCTV streams become structured signal: people counting, trajectory flow, dwell heatmaps, and product or asset ranking. Turn every existing camera into a perception node without ripping out hardware.',
    image: '/landing/screen-video-analytic.webp',
    alt: 'Video analytics with people counting, trajectory flow, heatmaps and occupancy charts',
    url: 'centaurops.com/intelligence/video-analytic',
  },
  {
    id: 'agents',
    title: 'AI Agent Orchestration',
    desc: 'Deploy specialist agents for HVAC tuning, security triage, incident routing, and citizen-service workflows. Each agent operates on the perception layer with measurable resolution rates and human-in-the-loop checkpoints.',
    image: '/landing/screen-ai-copilot.webp',
    alt: 'AI copilot view with agent actions per hour, latency, agent activity and a live agent feed',
    url: 'centaurops.com/intelligence/copilot',
  },
  {
    id: 'energy',
    title: 'Energy Optimization',
    desc: 'Occupancy-aware load profiles, peak-shaving recommendations, and scenario simulation per building. Cut consumption without sacrificing comfort — driven by what the perception layer actually observes, not static schedules.',
    image: '/landing/screen-energy.webp',
    alt: 'Energy and utilities dashboard with a 24-hour demand profile and consumption by building',
    url: 'centaurops.com/operations/energy',
  },
  {
    id: 'atlas',
    title: 'Geospatial Atlas',
    desc: 'Estates, mills, and field assets on one national map. Satellite imagery, drone overflights, and ground IoT are fused so the anomalies worth a field visit surface first.',
    image: '/landing/screen-atlas.webp',
    alt: 'Satellite atlas of Indonesia with plantation, mill and estate markers by commodity',
    url: 'centaurops.com/agribisnis/atlas',
  },
];

const MORE = [
  {
    icon: Wifi,
    title: 'Space Reader',
    desc: 'Wi-Fi CSI sensing detects presence, occupancy, and motion through walls — no cameras, no wearables, no privacy trade-off. The ambient signal already in your building becomes a continuous occupancy feed.',
  },
  {
    icon: Activity,
    title: 'Predictive Maintenance',
    desc: 'Condition-based alerts anchored to assets, floors, and zones inside the spatial twin. Failure signatures from sensor fusion convert into work orders before SLAs slip.',
  },
  {
    icon: Leaf,
    title: 'ESG & Compliance',
    desc: 'Auditable carbon, water, and occupancy reporting wired to the same signals that run your operations. One source of truth for portfolio governance, investor disclosure, and regulator submissions.',
  },
];

const STEPS = [
  {
    icon: Radar,
    title: 'Sense',
    desc: 'Cameras, Wi-Fi signals, sensors, and maps you already have become perception nodes — no rip-and-replace.',
    tags: ['CCTV vision', 'Wi-Fi CSI', 'IoT telemetry', 'Geospatial'],
  },
  {
    icon: Cpu,
    title: 'Fuse',
    desc: 'Every stream is grounded in real-world geometry inside the 3D spatial twin, from portfolio down to a single floor.',
    tags: ['Spatial twin', 'Sensor fusion'],
  },
  {
    icon: Bot,
    title: 'Decide',
    desc: 'Specialist AI agents triage, forecast, and recommend on the perception layer, with human-in-the-loop checkpoints.',
    tags: ['AI agents', 'Human approval'],
  },
  {
    icon: Workflow,
    title: 'Act',
    desc: 'Findings turn into work orders, dispatches, and auditable reports before SLAs slip.',
    tags: ['Work orders', 'Dispatch', 'Reports'],
  },
];

export function LandingPlatform() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [viewRef, inView] = useInView<HTMLDivElement>(false, 0.2);
  const tiltRef = useTilt<HTMLDivElement>();
  const dragStart = useRef<number | null>(null);
  const tabList = useRef<HTMLDivElement>(null);

  // On phones the tabs are a horizontal strip: keep the active one in view.
  // Scrolls the strip itself, never the page.
  useEffect(() => {
    const list = tabList.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const tab = list.children[active] as HTMLElement | undefined;
    if (!tab) return;
    list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 20, behavior: 'smooth' });
  }, [active]);

  const count = SLIDES.length;
  const go = (index: number) => setActive(((index % count) + count) % count);
  const current = SLIDES[active];

  // Swipe left / right on the screen to change slide.
  const onPointerDown = (event: ReactPointerEvent) => {
    dragStart.current = event.clientX;
  };
  const onPointerUp = (event: ReactPointerEvent) => {
    if (dragStart.current === null) return;
    const delta = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(delta) > 48) go(active + (delta < 0 ? 1 : -1));
  };

  return (
    <>
      <section id="platform" className={s.section}>
        <div className={s.wrap}>
          <div className={s.head} data-reveal>
            <div className={s.kicker}>Core capabilities</div>
            <h2 className={s.h2}>
              A perception layer for <em>physical operations.</em>
            </h2>
            <p className={s.lede}>
              One platform, grounded in real-world geometry. These are live screens from CentaurOps
              — step through them.
            </p>
          </div>

          <div
            ref={viewRef}
            className={s.slides}
            data-paused={hovering || !inView ? '' : undefined}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onFocus={() => setHovering(true)}
            onBlur={() => setHovering(false)}
            data-reveal
          >
            <div ref={tabList} className={s.tabs} role="tablist" aria-label="Platform capabilities">
              {SLIDES.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  id={`slide-tab-${slide.id}`}
                  aria-selected={i === active}
                  aria-controls="slide-panel"
                  className={s.tab}
                  onClick={() => go(i)}
                >
                  <span className={s.tabRail} aria-hidden>
                    {/* Remounted per slide so the fill restarts; its end advances the deck. */}
                    {i === active && <i key={active} onAnimationEnd={() => go(active + 1)} />}
                  </span>
                  <span className={s.tabHead}>
                    <span className={s.tabNum}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={s.tabTitle}>{slide.title}</span>
                  </span>
                  <span className={s.tabBody}>
                    <span>{slide.desc}</span>
                  </span>
                </button>
              ))}
            </div>

            <div>
              <div
                className={s.stage}
                id="slide-panel"
                role="tabpanel"
                aria-labelledby={`slide-tab-${current.id}`}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (dragStart.current = null)}
              >
                <div ref={tiltRef} className={s.stageTilt}>
                  <ScreenFrame url={current.url} scan>
                    <div className={s.frameBody}>
                      {SLIDES.map((slide, i) => (
                        <img
                          key={slide.id}
                          className={s.slide}
                          data-active={i === active ? '' : undefined}
                          src={slide.image}
                          alt={i === active ? slide.alt : ''}
                          aria-hidden={i === active ? undefined : true}
                          width={1464}
                          height={812}
                          loading="lazy"
                          draggable={false}
                        />
                      ))}
                    </div>
                  </ScreenFrame>
                </div>
              </div>

              <div className={s.slideCaption} key={current.id}>
                <h3>{current.title}</h3>
                <p>{current.desc}</p>
              </div>

              <div className={s.stageMeta}>
                <div className={s.dots}>
                  {SLIDES.map((slide, i) => (
                    <button
                      key={slide.id}
                      type="button"
                      className={s.dot}
                      aria-label={`Show ${slide.title}`}
                      aria-current={i === active}
                      onClick={() => go(i)}
                    />
                  ))}
                </div>
                <div className={s.arrows}>
                  <button
                    type="button"
                    className={s.arrowBtn}
                    aria-label="Previous screen"
                    onClick={() => go(active - 1)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className={s.arrowBtn}
                    aria-label="Next screen"
                    onClick={() => go(active + 1)}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className={s.more}>
            {MORE.map((item, i) => (
              <article
                key={item.title}
                className={s.card}
                data-reveal
                style={{ '--d': i } as CSSProperties}
              >
                <div className={s.cardIcon}>
                  <item.icon size={20} strokeWidth={1.6} aria-hidden />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className={`${s.section} ${s.sectionAlt}`}>
        <div className={s.wrap}>
          <div className={`${s.head} ${s.headCenter}`} data-reveal>
            <div className={s.kicker}>How it works</div>
            <h2 className={s.h2}>
              From raw signal to <em>operational action.</em>
            </h2>
          </div>

          <div className={s.pipeline} data-reveal>
            <div className={s.pipeLine} aria-hidden />
            {STEPS.map((step, i) => (
              <div key={step.title} className={s.step} data-reveal style={{ '--d': i + 1 } as CSSProperties}>
                <div className={s.stepNode}>
                  <step.icon size={22} strokeWidth={1.5} aria-hidden />
                </div>
                <div className={s.stepIdx}>Step {String(i + 1).padStart(2, '0')}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <div className={s.stepTags}>
                  {step.tags.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
