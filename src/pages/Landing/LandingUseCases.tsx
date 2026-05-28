import { useState } from 'react';
import { landing } from './landingStyles';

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
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section
      id="usecases"
      style={{
        background: landing.bgDeep,
        padding: '80px 32px 100px',
        borderTop: '1px solid rgba(0,212,255,0.08)',
      }}
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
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
          // Use Cases
        </div>
        <h2
          style={{
            fontFamily: landing.fontDisplay,
            fontSize: 'clamp(22px, 3vw, 36px)',
            fontWeight: 800,
            color: landing.text,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            textAlign: 'center',
            marginBottom: 12,
            lineHeight: 1.15,
          }}
        >
          Perception In
          <br />
          Production
        </h2>
        <p
          style={{
            fontFamily: landing.fontBody,
            fontSize: 16,
            color: landing.muted,
            textAlign: 'center',
            marginBottom: 48,
            lineHeight: 1.5,
          }}
        >
          The same perception layer — cameras, Wi-Fi CSI, IoT, geospatial — adapts to wildly different operating environments. Here is what it looks like in the field.
        </p>

        {CASES.map((sector, si) => (
          <div key={sector.sector}>
            <div
              style={{
                fontFamily: landing.fontMono,
                fontSize: 10,
                color: landing.dim,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginBottom: 8,
                marginTop: si === 0 ? 0 : 28,
              }}
            >
              — {sector.sector}
            </div>
            {sector.items.map((item, ii) => {
              const key = `${si}-${ii}`;
              const isOpen = open === key;
              return (
                <div
                  key={key}
                  style={{
                    border: `1px solid ${isOpen ? 'rgba(0,212,255,0.4)' : 'rgba(0,212,255,0.12)'}`,
                    borderRadius: 2,
                    marginBottom: 8,
                    overflow: 'hidden',
                    background: isOpen ? 'rgba(0,212,255,0.04)' : landing.panel,
                    transition: 'all 200ms',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : key)}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      padding: '14px 18px',
                      cursor: 'pointer',
                      background: 'none',
                      border: 'none',
                      color: 'inherit',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: landing.fontBody,
                        fontSize: 15,
                        fontWeight: 700,
                        color: landing.text,
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.title}
                    </span>
                    <span
                      style={{
                        color: landing.cyan,
                        fontSize: 18,
                        fontWeight: 300,
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                        transition: 'transform 200ms',
                        lineHeight: 1,
                        flexShrink: 0,
                        marginLeft: 12,
                      }}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 18px 18px' }}>
                      {item.subtitle && (
                        <div
                          style={{
                            fontFamily: landing.fontBody,
                            fontSize: 13,
                            fontWeight: 600,
                            color: landing.cyan,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            marginBottom: 8,
                          }}
                        >
                          {item.subtitle}
                        </div>
                      )}
                      <p
                        style={{
                          fontFamily: landing.fontBody,
                          fontSize: 14,
                          color: landing.muted,
                          lineHeight: 1.6,
                          marginBottom: item.bullets?.length ? 12 : 0,
                        }}
                      >
                        {item.desc}
                      </p>
                      {item.bullets && item.bullets.length > 0 && (
                        <ul
                          style={{
                            margin: 0,
                            paddingLeft: 18,
                            fontFamily: landing.fontBody,
                            fontSize: 14,
                            color: landing.muted,
                            lineHeight: 1.7,
                          }}
                        >
                          {item.bullets.map(b => (
                            <li key={b} style={{ marginBottom: 4 }}>
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        <p
          style={{
            marginTop: 48,
            textAlign: 'center',
            fontFamily: landing.fontBody,
            fontSize: 16,
            color: landing.muted,
          }}
        >
          Exploring any AI use cases?{' '}
          <a
            href="mailto:contact@centaurops.com"
            style={{ color: landing.cyan, textDecoration: 'none', fontWeight: 600 }}
          >
            Talk with us!
          </a>
        </p>
      </div>
    </section>
  );
}
