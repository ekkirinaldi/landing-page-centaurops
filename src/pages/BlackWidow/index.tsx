import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePublicPageScroll } from '@/hooks/usePublicPageScroll';
import DemoDialog from './DemoDialog';
import Header from './Header';
import s from './blackwidow.module.css';

const TITLE = 'Centaurops BlackWidow | AI-Powered Red Teaming';
const DESCRIPTION =
  'Centaurops BlackWidow — AI-powered red teaming for enterprise infrastructure, applications and AI systems.';

/**
 * The app is a single-page bundle with one index.html, so the document title,
 * description and theme colour for this route are set on mount and put back
 * when the visitor leaves for the landing page or the platform.
 */
function usePageMeta() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = TITLE;

    const setMeta = (name: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      const created = !el;
      if (!el) {
        el = document.createElement('meta');
        el.name = name;
        document.head.appendChild(el);
      }
      const prev = el.content;
      el.content = content;
      return () => {
        if (created) el!.remove();
        else el!.content = prev;
      };
    };
    const restoreDescription = setMeta('description', DESCRIPTION);
    const restoreTheme = setMeta('theme-color', '#090b10');

    const html = document.documentElement;
    const prevScroll = html.style.scrollBehavior;
    // Arriving from the landing page keeps its scroll offset; start at the top
    // (before smooth scrolling is switched on, so it does not animate).
    if (!window.location.hash) window.scrollTo(0, 0);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      html.style.scrollBehavior = 'smooth';
    }

    return () => {
      document.title = prevTitle;
      restoreDescription();
      restoreTheme();
      html.style.scrollBehavior = prevScroll;
    };
  }, []);
}

const capabilities = [
  {
    title: "Map your attack surface",
    body: "Automate reconnaissance and connect domains, services, technologies, endpoints and vulnerabilities into a graph. See how weaknesses relate to one another.",
  },
  {
    title: "Test like an adversary",
    body: "AI agents plan and adapt multi-step testing, from discovery through exploitation and post-exploitation, within approved rules of engagement.",
  },
  {
    title: "Keep humans in control",
    body: "Define scope, permitted actions and approval requirements. High-impact actions require authorization; actions are logged for review.",
  },
  {
    title: "Test your AI systems too",
    body: "Assess LLM applications, chatbots and agents for prompt injection, jailbreaks and sensitive-data leakage. Review attack success rates and evidence transcripts mapped to OWASP LLM and MITRE ATLAS.",
  },
  {
    title: "Prove it, then fix it",
    body: "Provide evidence-backed findings and prioritized remediation, including proposed code fixes for engineering teams to review.",
  },
];

const features = [
  ["Graph-based attack surface mapping", "See relationships and attack paths, not just vulnerability lists."],
  ["Autonomous, agentic testing", "AI-driven reconnaissance, exploitation and post-exploitation within approved scope."],
  ["Parallel specialist agents", "Explore multiple attack angles concurrently."],
  ["Human approval gates", "Sensitive actions pause for authorization."],
  ["LLM and agent security testing", "Probe AI endpoints and measure attack success rates."],
  ["Standards-mapped findings", "OWASP LLM and MITRE ATLAS alignment for AI-related weaknesses."],
  ["Isolated testing environment", "Offensive tooling runs in a contained sandbox."],
  ["Self-hosted deployment", "Discuss availability and data residency requirements with our team."],
  ["Extensible integrations", "Connect additional tools and workflows through protocols such as MCP."],
  ["Reports and evidence", "Supporting evidence for engineering and audit review."],
];

const steps = [
  ["Define scope", "Set targets, rules of engagement and approval requirements."],
  ["Map", "Discover and graph exposed assets and technologies."],
  ["Test", "Probe for exploitable paths with human approval where required."],
  ["Validate", "Confirm findings with supporting evidence, not just scanner noise."],
  ["Remediate", "Prioritize engineering fixes and retest after remediation."],
];

const teams = [
  ["Security teams", "Expand testing coverage without waiting for the next annual assessment."],
  ["CISOs and CTOs", "Obtain defensible evidence of what is actually exploitable."],
  ["AI and platform teams", "Adversarially test LLM applications and agents before release."],
  ["Consultancies and red teams", "Accelerate routine work and focus experts on complex attack paths."],
];

const why = [
  ["Speed", "Repeat reconnaissance and routine testing instead of relying on annual assessments."],
  ["Context", "Graph-based analysis shows how issues connect."],
  ["Control", "Scope limits, approval gates and audit trails support accountability."],
  ["AI-ready", "Cover traditional infrastructure as well as LLM applications."],
];

function AttackGraph() {
  return (
    <svg
      className={s.graph}
      viewBox="0 0 520 355"
      role="img"
      aria-label="Illustrative attack surface graph connecting a domain to an API gateway, web application and AI endpoint, with an example finding and approval gate"
    >
      <path
        className={s.edge}
        d="M260 69V93H100V120M260 93V120M260 93H420V120M100 165V192H180V225M260 165V192H180M420 165V225M180 270V303H260M420 270V303H260"
      />
      <path className={`${s.edge} ${s.hot}`} d="M260 165V192H180V225M420 165V225" />
      <rect className={s.node} x="185" y="25" width="150" height="44" rx="6" />
      <text x="260" y="44" textAnchor="middle">example.test</text>
      <text className={s.sub} x="260" y="58" textAnchor="middle">Approved scope</text>
      <rect className={s.node} x="30" y="120" width="140" height="45" rx="6" />
      <text x="100" y="146" textAnchor="middle">Web application</text>
      <rect className={s.node} x="190" y="120" width="140" height="45" rx="6" />
      <text x="260" y="146" textAnchor="middle">API gateway</text>
      <rect className={s.node} x="350" y="120" width="140" height="45" rx="6" />
      <text x="420" y="146" textAnchor="middle">AI endpoint</text>
      <rect className={s.risk} x="100" y="225" width="160" height="45" rx="6" />
      <text x="180" y="244" textAnchor="middle">Example finding</text>
      <text className={s.sub} x="180" y="258" textAnchor="middle">Evidence review</text>
      <rect className={s.node} x="340" y="225" width="160" height="45" rx="6" />
      <text x="420" y="244" textAnchor="middle">Approval gate</text>
      <text className={s.sub} x="420" y="258" textAnchor="middle">Human decision</text>
      <circle cx="260" cy="303" r="5" fill="#75d9b0" />
      <text x="260" y="329" textAnchor="middle">Prioritized remediation</text>
    </svg>
  );
}

export default function BlackWidowPage() {
  usePublicPageScroll();
  usePageMeta();

  return (
    <div className={s.root}>
      <a className={s.skip} href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <div className={s.hero}>
          <div className={`${s.wrap} ${s.heroGrid}`}>
            <div>
              <div className={s.eyebrow}>AI-powered adversarial security</div>
              <h1>
                Find what attackers would find <span>first.</span>
              </h1>
              <p className={s.lead}>
                Centaurops BlackWidow maps your attack surface, tests it the way
                an adversary would, and shows you the evidence. Your team stays
                in control of every high-impact action.
              </p>
              <div className={s.actions}>
                <button type="button" className={`${s.btn} ${s.primary}`} data-demo>
                  Request a demo ↗
                </button>
                <a className={s.btn} href="#workflow">
                  See how it works ↓
                </a>
              </div>
              <p className={s.fine}>
                <b>●</b> Authorized testing only. Every engagement runs within a
                defined scope.
              </p>
            </div>

            <div className={s.console}>
              <div className={s.consoleHead}>
                <span>BLACKWIDOW / ATTACK SURFACE</span>
                <span>
                  <i className={s.dot} />
                  DEMO VIEW
                </span>
              </div>
              <AttackGraph />
              <div className={s.consoleFoot}>
                <span>ILLUSTRATIVE DATA · NOT A LIVE SCAN</span>
                <span>APPROVED SCOPE</span>
              </div>
            </div>
          </div>
        </div>

        <div className={s.strip}>
          <div className={s.wrap}>
            <span>ATTACK SURFACE MAPPING</span>
            <span>AGENTIC RED TEAMING</span>
            <span>LLM SECURITY</span>
            <span>HUMAN APPROVAL</span>
          </div>
        </div>

        <section className={s.section}>
          <div className={`${s.wrap} ${s.problem}`}>
            <div>
              <div className={s.eyebrow}>The challenge</div>
              <h2>Your attack surface doesn&apos;t wait for your next penetration test.</h2>
            </div>
            <div>
              <p>
                New cloud services, APIs, third-party integrations, LLM
                applications and AI agents change your exposure every week.
                Annual penetration tests can&apos;t keep up. Manual testing is
                slow and expensive, and findings can go stale before they&apos;re
                fixed.
              </p>
              <p>
                BlackWidow gives security teams a faster, repeatable way to find
                and prove real exposure.
              </p>
            </div>
          </div>
        </section>

        <section className={s.section} id="capabilities">
          <div className={s.wrap}>
            <div className={s.intro}>
              <div className={s.eyebrow}>Core capabilities</div>
              <h2>From discovery to defensible evidence.</h2>
              <p>Adversarial testing designed for modern enterprise systems and AI applications.</p>
            </div>
            <div className={s.cards}>
              {capabilities.map((c, i) => (
                <article key={c.title} className={s.card}>
                  <span className={s.num}>0{i + 1} / CAPABILITY</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.intro}>
              <div className={s.eyebrow}>Technical capabilities</div>
              <h2>Built for modern security teams.</h2>
            </div>
            <div className={s.capabilities}>
              {features.map(([h, p]) => (
                <article key={h} className={s.feature}>
                  <span className={s.mark} aria-hidden="true">
                    [+]
                  </span>
                  <div>
                    <h3>{h}</h3>
                    <p>{p}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section} id="workflow">
          <div className={s.wrap}>
            <div className={s.intro}>
              <div className={s.eyebrow}>The engagement</div>
              <h2>Five steps. One controlled workflow.</h2>
            </div>
            <div className={s.steps}>
              {steps.map(([h, p], i) => (
                <article key={h} className={s.step}>
                  <b>0{i + 1}</b>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section} id="teams">
          <div className={s.wrap}>
            <div className={s.intro}>
              <div className={s.eyebrow}>Who it’s for</div>
              <h2>Security across the enterprise.</h2>
            </div>
            <div className={`${s.cards} ${s.two}`}>
              {teams.map(([h, p]) => (
                <article key={h} className={s.card}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.wrap}>
            <div className={s.intro}>
              <div className={s.eyebrow}>Why BlackWidow</div>
              <h2>More context. More control.</h2>
            </div>
            <div className={s.why}>
              {why.map(([h, p]) => (
                <article key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.responsible}`} id="responsible">
          <div className={s.wrap}>
            <div className={s.notice}>
              <h3>Responsible use. By design.</h3>
              <p>
                BlackWidow is for authorized security testing only. Test only
                systems you own or have written permission to assess. Define
                scope and rules of engagement before every engagement, and keep
                humans responsible for decisions that could affect production
                systems or sensitive data.
              </p>
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.closing}`}>
          <div className={s.wrap}>
            <div className={s.eyebrow}>Get started</div>
            <h2>Find the weak points before someone else does.</h2>
            <p>
              See BlackWidow test a safe demo environment, from attack-surface
              map to evidence-backed findings.
            </p>
            <div className={s.actions}>
              <button type="button" className={`${s.btn} ${s.primary}`} data-demo>
                Book a demo ↗
              </button>
              <button type="button" className={s.btn} data-demo>
                Talk to our team
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={`${s.wrap} ${s.footerRow}`}>
          <span>Centaurops BlackWidow · AI-powered red teaming</span>
          <Link className={s.parent} to="/">
            A <em>CentaurOps</em> product ↗
          </Link>
          <a href="#responsible">Authorized testing only</a>
          <a href="#main">Back to top ↑</a>
        </div>
      </footer>

      <DemoDialog />
    </div>
  );
}
