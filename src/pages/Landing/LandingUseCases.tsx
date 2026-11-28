import { useState } from 'react';
import type { CSSProperties } from 'react';
import s from './landing.module.css';

interface UseCaseItem {
  title: string;
  subtitle?: string;
  desc: string;
  bullets?: string[];
}

interface UseCaseSector {
  sector: string;
  items: UseCaseItem[];
}

/** Use cases aligned with https://centaurops.com/ */
const CASES: UseCaseSector[] = [
  {
    sector: 'Public Sector',
    items: [
      {
        title: 'Emergency Response Coordination',
        subtitle: 'Intelligent Emergency Management',
        desc: 'Streamline emergency response operations with AI-powered coordination systems. CentaurOps automatically routes emergency calls, dispatches appropriate resources, and provides real-time updates to all stakeholders involved in crisis management.',
        bullets: [
          'Automated call routing and prioritization',
          'Real-time resource tracking and allocation',
          'Multi-agency coordination and communication',
          'Predictive analytics for incident prevention',
        ],
      },
      {
        title: 'Smart City Management',
        subtitle: 'Urban Monitoring & Automation',
        desc: 'CentaurOps enables real-time monitoring of city infrastructure, traffic patterns, and public services. Our AI platform integrates data from IoT sensors, CCTV cameras, and citizen reports to provide actionable insights for urban planning and emergency response.',
        bullets: [
          'Real-time traffic management and optimization',
          'Automated incident detection and response',
          'Citizen service request automation',
          'IoT monitoring and alerts',
        ],
      },
      {
        title: 'Centralized Knowledge Management',
        subtitle: 'Unified Information Management',
        desc: 'Break down information silos and create a unified knowledge base across all departments and systems. CentaurOps centralizes data from multiple sources, enabling seamless access to critical information and improving decision-making processes.',
        bullets: [
          'Cross-departmental data integration',
          'Unified search and retrieval systems',
          'Automated data synchronization',
          'Secure access control and permissions',
        ],
      },
    ],
  },
  {
    sector: 'Marine',
    items: [
      {
        title: 'Maritime Safety & Navigation',
        subtitle: 'Advanced Maritime Safety Systems',
        desc: 'Enhance maritime safety with AI-powered navigation and monitoring systems. CentaurOps provides real-time vessel tracking, collision avoidance, and emergency response coordination to ensure safe maritime operations.',
        bullets: [
          'Real-time vessel tracking and collision avoidance',
          'Weather monitoring and route optimization',
          'Automated emergency response coordination',
          'Maritime traffic management and regulation',
        ],
      },
    ],
  },
  {
    sector: 'Water Industry',
    items: [
      {
        title: 'Market & Risk Intelligence with Aquadata',
        subtitle: 'Decision-grade data for Indonesia\'s water sector',
        desc: 'Aquadata helps PDAM operators and infrastructure investors find new water markets, validate revenue, and mitigate asset risk with curated, ready-to-use intelligence.',
        bullets: [
          'Demand discovery by region and segment',
          'Tariff and revenue scenario validation',
          'Asset and operational risk monitoring',
          'Investor-ready KPI dashboards',
        ],
      },
    ],
  },
  {
    sector: 'Agribisnis',
    items: [
      {
        title: 'Plantation & Estate Monitoring',
        subtitle: 'Geospatial Perception For Field Operations',
        desc: 'Fuse satellite imagery, drone overflights, and ground IoT to track crop health, water stress, and yield zones across estates. CentaurOps surfaces the anomalies worth a field visit so agronomists stop driving blind.',
        bullets: [
          'NDVI and canopy-stress detection per block',
          'Irrigation and rainfall correlation alerts',
          'Yield-zone mapping and harvest scheduling',
          'Encroachment and land-use change monitoring',
        ],
      },
      {
        title: 'Cold Chain & Post-Harvest Integrity',
        subtitle: 'Sensor Fusion From Storage To Shipment',
        desc: 'Continuous temperature, humidity, and presence sensing across warehouses, packhouses, and refrigerated transit. The perception layer flags excursions and predicts spoilage risk before it hits the invoice.',
        bullets: [
          'Real-time temperature and humidity excursion alerts',
          'CCTV-verified loading and dispatch events',
          'Spoilage-risk scoring per shipment',
          'Compliance logs for buyers and auditors',
        ],
      },
    ],
  },
];

export function LandingUseCases() {
  const [active, setActive] = useState(0);
  const sector = CASES[active];

  return (
    <section id="usecases" className={s.section}>
      <div className={s.wrap}>
        <div className={s.head} data-reveal>
          <div className={s.kicker}>Use cases</div>
          <h2 className={s.h2}>
            Built for the sectors that <em>run on the physical world.</em>
          </h2>
        </div>

        <div className={s.sectors} role="tablist" aria-label="Industries" data-reveal>
          {CASES.map((item, i) => (
            <button
              key={item.sector}
              type="button"
              role="tab"
              id={`sector-tab-${i}`}
              aria-selected={i === active}
              aria-controls="sector-panel"
              className={s.sector}
              onClick={() => setActive(i)}
            >
              {item.sector}
              <small>{String(item.items.length).padStart(2, '0')}</small>
            </button>
          ))}
        </div>

        {/* Keyed by sector so the cards replay their entrance on every switch. */}
        <div
          key={sector.sector}
          className={s.cases}
          id="sector-panel"
          role="tabpanel"
          aria-labelledby={`sector-tab-${active}`}
        >
          {sector.items.map((item, i) => (
            <article
              key={item.title}
              className={`${s.card} ${s.case}`}
              style={{ '--i': i } as CSSProperties}
            >
              {item.subtitle && <div className={s.caseSub}>{item.subtitle}</div>}
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              {item.bullets && (
                <ul className={s.bullets}>
                  {item.bullets.map(bullet => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
