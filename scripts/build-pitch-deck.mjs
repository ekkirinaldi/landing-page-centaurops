// Generates dist/pitch/artha-graha.pptx — CentaurOps pitch deck.
// Run via `npm run build:pitch`.

import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import PptxGenJS from 'pptxgenjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_PATH = resolve(__dirname, '../dist/pitch/artha-graha.pptx');

// --- CentaurOps palette (pptxgenjs wants hex without `#`) -------------------
const C = {
  void:      '020810',
  base:      '050D1A',
  panel:     '0A1628',
  elevated:  '0D1F3C',
  cyan:      '00D4FF',
  cyanDim:   '006F8A',
  cyan300:   '33D8FF',
  navy:      '4A6080',
  navyDeep:  '112240',
  green:     '00FF88',
  amber:     'FF8C00',
  red:       'FF4500',
  purple:    '9B30FF',
  text:      'E0F4FF',
  text2:     '7ABBD0',
  textMuted: '3A5470',
  white:     'FFFFFF',
};

const FONT_DISPLAY = 'Calibri';
const FONT_BODY    = 'Calibri';
const FONT_MONO    = 'Consolas';

// --- Layout constants (inches) ----------------------------------------------
const W = 13.33;
const H = 7.5;
const PAD = 0.5;
const TITLE_Y = 0.55;
const RULE_Y = 1.55;
const BODY_Y = 1.85;
const FOOTER_Y = 7.0;

const pres = new PptxGenJS();
pres.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5
pres.title = 'CentaurOps — The Physical Perception Layer';
pres.company = 'vektor.international';
pres.subject = 'Proposal for Artha Graha Network';
pres.author = 'CentaurOps';

// --- Helpers ----------------------------------------------------------------
function fillBase(slide, color = C.base) {
  slide.background = { color };
}

function addBorderRule(slide, { x, y, w, h = 0.03, color = C.cyan }) {
  slide.addShape('rect', { x, y, w, h, fill: { color }, line: { color, width: 0 } });
}

function addHudLabel(slide, text, { x = PAD, y = 0.3 } = {}) {
  slide.addText(text, {
    x, y, w: 6, h: 0.3,
    fontFace: FONT_MONO, fontSize: 10, color: C.cyan,
    bold: true, charSpacing: 4,
  });
}

function addTitle(slide, title) {
  slide.addText(title, {
    x: PAD, y: TITLE_Y, w: W - PAD * 2, h: 0.9,
    fontFace: FONT_DISPLAY, fontSize: 32, bold: true, color: C.text,
    charSpacing: 2,
  });
  addBorderRule(slide, { x: PAD, y: RULE_Y, w: 1.4, h: 0.04 });
  addBorderRule(slide, { x: PAD + 1.5, y: RULE_Y + 0.005, w: W - PAD * 2 - 1.5, h: 0.02, color: C.cyanDim });
}

function addFooter(slide, idx, total) {
  addBorderRule(slide, { x: PAD, y: FOOTER_Y, w: W - PAD * 2, h: 0.015, color: C.cyanDim });
  slide.addText('// CENTAUROPS · PROPOSAL FOR ARTHA GRAHA · CONFIDENTIAL', {
    x: PAD, y: FOOTER_Y + 0.1, w: 8, h: 0.3,
    fontFace: FONT_MONO, fontSize: 9, color: C.text2, charSpacing: 3,
  });
  slide.addText(`${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, {
    x: W - PAD - 1.5, y: FOOTER_Y + 0.1, w: 1.5, h: 0.3,
    fontFace: FONT_MONO, fontSize: 9, color: C.cyan, align: 'right', charSpacing: 3,
  });
}

function addPanel(slide, { x, y, w, h, fill = C.panel, border = C.cyanDim }) {
  slide.addShape('rect', {
    x, y, w, h,
    fill: { color: fill },
    line: { color: border, width: 0.75 },
  });
}

function addKpi(slide, { x, y, w, label, value, accent = C.cyan }) {
  addPanel(slide, { x, y, w, h: 1.1 });
  slide.addText(label, {
    x: x + 0.15, y: y + 0.1, w: w - 0.3, h: 0.3,
    fontFace: FONT_MONO, fontSize: 9, color: C.text2, charSpacing: 3, bold: true,
  });
  slide.addText(value, {
    x: x + 0.15, y: y + 0.4, w: w - 0.3, h: 0.65,
    fontFace: FONT_DISPLAY, fontSize: 26, bold: true, color: accent,
  });
}

const SLIDE_COUNT = 12;
let SLIDE_INDEX = 0;
function newSlide({ title, hud, footer = true } = {}) {
  SLIDE_INDEX += 1;
  const slide = pres.addSlide();
  fillBase(slide);
  if (hud) addHudLabel(slide, hud);
  if (title) addTitle(slide, title);
  if (footer) addFooter(slide, SLIDE_INDEX, SLIDE_COUNT);
  return slide;
}

// ============================================================================
// SLIDE 1 — Cover
// ============================================================================
{
  const slide = pres.addSlide();
  fillBase(slide, C.void);

  // Grid backdrop (decorative cyan rules)
  for (let i = 0; i < 6; i++) {
    addBorderRule(slide, { x: 0, y: 0.6 + i * 1.1, w: W, h: 0.01, color: C.navyDeep });
  }
  addBorderRule(slide, { x: 0, y: 0, w: W, h: 0.08, color: C.cyan });
  addBorderRule(slide, { x: 0, y: H - 0.08, w: W, h: 0.08, color: C.cyan });

  slide.addText('// CENTAUROPS · SMART BUILDING MANAGEMENT', {
    x: PAD, y: 0.55, w: W - PAD * 2, h: 0.4,
    fontFace: FONT_MONO, fontSize: 12, color: C.cyan, bold: true, charSpacing: 4,
  });

  slide.addText('CENTAUROPS', {
    x: PAD, y: 1.9, w: W - PAD * 2, h: 1.3,
    fontFace: FONT_DISPLAY, fontSize: 72, bold: true, color: C.text, charSpacing: 8,
  });

  slide.addText('The Physical Perception Layer', {
    x: PAD, y: 3.3, w: W - PAD * 2, h: 0.8,
    fontFace: FONT_DISPLAY, fontSize: 36, color: C.cyan, italic: false, charSpacing: 2,
  });

  addBorderRule(slide, { x: PAD, y: 4.2, w: 2.2, h: 0.06 });

  slide.addText('Operating system for Artha Graha\u2019s physical assets — unifying IoT telemetry, AI agents, and a live 3D spatial twin into one command surface for SCBD.', {
    x: PAD, y: 4.45, w: 9.5, h: 1.4,
    fontFace: FONT_BODY, fontSize: 16, color: C.text2,
  });

  // Right-side metadata block
  addPanel(slide, { x: 10.2, y: 4.45, w: 2.6, h: 1.9, fill: C.panel, border: C.cyan });
  slide.addText('PREPARED FOR', {
    x: 10.35, y: 4.55, w: 2.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 9, color: C.cyan, bold: true, charSpacing: 3,
  });
  slide.addText('Artha Graha Network', {
    x: 10.35, y: 4.8, w: 2.4, h: 0.4,
    fontFace: FONT_DISPLAY, fontSize: 18, color: C.text, bold: true,
  });
  slide.addText('SCBD · Jakarta', {
    x: 10.35, y: 5.2, w: 2.4, h: 0.3,
    fontFace: FONT_BODY, fontSize: 12, color: C.text2,
  });
  addBorderRule(slide, { x: 10.35, y: 5.55, w: 2.3, h: 0.02, color: C.cyanDim });
  slide.addText('PROPOSAL · MAY 2026', {
    x: 10.35, y: 5.65, w: 2.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 9, color: C.text2, charSpacing: 3,
  });
  slide.addText('vektor.international', {
    x: 10.35, y: 5.95, w: 2.4, h: 0.3,
    fontFace: FONT_MONO, fontSize: 10, color: C.cyan300, charSpacing: 2,
  });

  slide.addText('// CONFIDENTIAL — NOT FOR EXTERNAL DISTRIBUTION', {
    x: PAD, y: H - 0.5, w: 8, h: 0.3,
    fontFace: FONT_MONO, fontSize: 8, color: C.textMuted, charSpacing: 3,
  });
}

// ============================================================================
// SLIDE 2 — The challenge
// ============================================================================
{
  const slide = newSlide({
    title: 'The challenge: a portfolio that doesn\u2019t talk to itself',
    hud: '// 02 · CONTEXT',
  });

  slide.addText('Artha Graha runs a vertically integrated SCBD portfolio across office, retail, and hospitality. Each asset has its own BMS, its own vendors, and its own data silo. The portfolio operates as a federation of buildings — not as a system.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 1.0,
    fontFace: FONT_BODY, fontSize: 14, color: C.text2,
  });

  const pains = [
    { h: 'No portfolio-wide view',  b: 'Energy, occupancy, and incidents live in 4+ disconnected systems.' },
    { h: 'Manual incident routing', b: 'Alarms reach humans before they reach context. Triage by phone.' },
    { h: 'Reactive maintenance',    b: 'Vendor SLAs tracked in spreadsheets. Penalties rarely enforced.' },
    { h: 'Energy waste',            b: 'Peak demand and tariff windows are not actively optimized.' },
    { h: 'ESG reporting pressure',  b: 'GRESB / carbon disclosure assembled by hand each quarter.' },
    { h: 'Tenant churn risk',       b: 'Lease expirations and renewal signals invisible to ops.' },
  ];
  pains.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = PAD + col * 4.1;
    const y = 3.1 + row * 1.7;
    addPanel(slide, { x, y, w: 3.9, h: 1.5 });
    addBorderRule(slide, { x: x + 0.2, y: y + 0.25, w: 0.25, h: 0.04 });
    slide.addText(p.h, {
      x: x + 0.2, y: y + 0.3, w: 3.6, h: 0.5,
      fontFace: FONT_DISPLAY, fontSize: 14, bold: true, color: C.text,
    });
    slide.addText(p.b, {
      x: x + 0.2, y: y + 0.75, w: 3.6, h: 0.7,
      fontFace: FONT_BODY, fontSize: 11, color: C.text2,
    });
  });
}

// ============================================================================
// SLIDE 3 — Thesis: the perception layer
// ============================================================================
{
  const slide = newSlide({
    title: 'Thesis: buildings already sense — they don\u2019t yet perceive',
    hud: '// 03 · POSITIONING',
  });

  slide.addText('Modern buildings have eyes (CCTV), ears (WiFi CSI), and nerves (IoT). What\u2019s missing is the layer in between — one that fuses raw signals into meaning, and meaning into action. CentaurOps is that layer.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.9,
    fontFace: FONT_BODY, fontSize: 14, color: C.text2,
  });

  const tiers = [
    {
      tag: '01 · SENSE',
      title: 'Raw signal',
      lines: ['CCTV streams', 'WiFi CSI mesh', 'BMS / IoT telemetry', 'Access control', 'Utility meters'],
      color: C.navy,
    },
    {
      tag: '02 · PERCEIVE',
      title: 'Fused meaning',
      lines: ['3D Spatial Twin', 'Anomaly detection', 'Occupancy inference', 'Predictive models', 'AI agent reasoning'],
      color: C.cyan,
    },
    {
      tag: '03 · ACT',
      title: 'Closed-loop action',
      lines: ['Work-order dispatch', 'Load shedding', 'Tenant comms', 'Vendor SLA enforcement', 'ESG reporting'],
      color: C.green,
    },
  ];
  tiers.forEach((t, i) => {
    const x = PAD + i * 4.15;
    const y = 3.15;
    addPanel(slide, { x, y, w: 3.95, h: 3.5, fill: C.panel, border: t.color });
    addBorderRule(slide, { x, y, w: 3.95, h: 0.06, color: t.color });
    slide.addText(t.tag, {
      x: x + 0.2, y: y + 0.2, w: 3.6, h: 0.3,
      fontFace: FONT_MONO, fontSize: 11, color: t.color, bold: true, charSpacing: 4,
    });
    slide.addText(t.title, {
      x: x + 0.2, y: y + 0.55, w: 3.6, h: 0.5,
      fontFace: FONT_DISPLAY, fontSize: 22, bold: true, color: C.text,
    });
    slide.addText(t.lines.map(l => `\u25B8  ${l}`).join('\n'), {
      x: x + 0.2, y: y + 1.2, w: 3.6, h: 2.2,
      fontFace: FONT_BODY, fontSize: 13, color: C.text2, paraSpaceAfter: 4,
    });
  });
}

// ============================================================================
// SLIDE 4 — One canvas, six modules
// ============================================================================
{
  const slide = newSlide({
    title: 'One canvas. Six modules. Every asset.',
    hud: '// 04 · PLATFORM',
  });

  slide.addText('CentaurOps is delivered as a single web shell. Every module shares the same scenario engine, severity model, AI agent feed, and design system — so operators move between portfolio and building without context switching.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.8,
    fontFace: FONT_BODY, fontSize: 13, color: C.text2,
  });

  const modules = [
    { code: 'COMMAND CENTER', desc: 'Executive KPIs, anomalies, agent activity. Portfolio at a glance.' },
    { code: 'SPATIAL TWIN',   desc: 'Mapbox GL 3D twin of the SCBD cluster. Click to drill.' },
    { code: 'PORTFOLIO',      desc: 'Building grid + per-asset detail with floor stack and tenants.' },
    { code: 'ENERGY',         desc: 'Demand curve, source mix, tariff windows, carbon trend.' },
    { code: 'WORK ORDERS',    desc: 'CMMS lifecycle, vendor SLA, velocity, aging histogram.' },
    { code: 'OPERATIONS',     desc: 'HVAC · Electrical · Water · Space Reader (WiFi-CSI presence).' },
  ];
  modules.forEach((m, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = PAD + col * 4.1;
    const y = 3.05 + row * 1.85;
    addPanel(slide, { x, y, w: 3.9, h: 1.65, fill: C.elevated });
    addBorderRule(slide, { x: x + 0.2, y: y + 0.25, w: 0.25, h: 0.04 });
    slide.addText(m.code, {
      x: x + 0.2, y: y + 0.3, w: 3.6, h: 0.4,
      fontFace: FONT_MONO, fontSize: 11, color: C.cyan, bold: true, charSpacing: 4,
    });
    slide.addText(m.desc, {
      x: x + 0.2, y: y + 0.75, w: 3.6, h: 0.85,
      fontFace: FONT_BODY, fontSize: 12, color: C.text2,
    });
  });
}

// ============================================================================
// SLIDE 5 — 3D Spatial Twin
// ============================================================================
{
  const slide = newSlide({
    title: '3D Spatial Twin — the portfolio as one map',
    hud: '// 05 · SPATIAL TWIN',
  });

  slide.addText('A live Mapbox GL JS v3 twin of the SCBD cluster. Buildings glow by health, pulse on alert, and drill to floor-level HVAC / elevator / security / fire signals. The portfolio map becomes the incident-command surface.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.95,
    fontFace: FONT_BODY, fontSize: 13, color: C.text2,
  });

  // Schematic map (cyan grid + 4 AG towers)
  addPanel(slide, { x: PAD, y: 3.0, w: 7.5, h: 3.7, fill: C.void, border: C.cyan });
  for (let i = 1; i < 8; i++) {
    addBorderRule(slide, { x: PAD + i * (7.5 / 8), y: 3.0, w: 0.01, h: 3.7, color: C.navyDeep });
  }
  for (let i = 1; i < 5; i++) {
    addBorderRule(slide, { x: PAD, y: 3.0 + i * (3.7 / 5), w: 7.5, h: 0.01, color: C.navyDeep });
  }

  const towers = [
    { code: 'AGB-01', x: PAD + 1.0,  y: 3.5, w: 0.6, h: 1.6, label: 'Artha Graha Building' },
    { code: 'PPM-03', x: PAD + 2.8,  y: 5.3, w: 2.4, h: 1.0, label: 'Pacific Place Mall' },
    { code: 'PPO-04', x: PAD + 5.4,  y: 3.5, w: 0.7, h: 1.9, label: 'Pacific Place Office' },
    { code: 'RCJ-05', x: PAD + 6.4,  y: 4.0, w: 0.6, h: 1.5, label: 'Ritz-Carlton' },
  ];
  towers.forEach((t) => {
    slide.addShape('rect', {
      x: t.x, y: t.y, w: t.w, h: t.h,
      fill: { color: C.cyan, transparency: 60 },
      line: { color: C.cyan, width: 1 },
    });
    slide.addText(t.code, {
      x: t.x - 0.3, y: t.y - 0.35, w: 1.2, h: 0.3,
      fontFace: FONT_MONO, fontSize: 9, color: C.cyan, bold: true, align: 'center',
    });
  });
  slide.addText('// SCBD CLUSTER · LIVE TWIN', {
    x: PAD + 0.2, y: 6.4, w: 6, h: 0.25,
    fontFace: FONT_MONO, fontSize: 9, color: C.text2, charSpacing: 4,
  });

  // Right column features
  const rightX = PAD + 8.1;
  const features = [
    { h: 'CLICK-TO-DRILL', d: 'Tap any tower → floor stack with HVAC / ELEV / SEC / FIRE flags.' },
    { h: 'HEALTH GLOW',    d: 'Markers shift cyan → amber → red as alerts escalate.' },
    { h: 'POI OVERLAY',    d: 'Lobbies, retail zones, parking, drop-off — all addressable.' },
    { h: 'INCIDENT MODE',  d: 'Pulse ring + side panel locks ops on the active asset.' },
  ];
  features.forEach((f, i) => {
    const y = 3.0 + i * 0.95;
    addPanel(slide, { x: rightX, y, w: 4.7, h: 0.85 });
    slide.addText(f.h, {
      x: rightX + 0.15, y: y + 0.08, w: 4.4, h: 0.3,
      fontFace: FONT_MONO, fontSize: 10, color: C.cyan, bold: true, charSpacing: 3,
    });
    slide.addText(f.d, {
      x: rightX + 0.15, y: y + 0.36, w: 4.4, h: 0.45,
      fontFace: FONT_BODY, fontSize: 11, color: C.text2,
    });
  });
}

// ============================================================================
// SLIDE 6 — AI Agent Orchestration
// ============================================================================
{
  const slide = newSlide({
    title: 'AI agents that close the loop while you sleep',
    hud: '// 06 · AGENT ORCHESTRATION',
  });

  slide.addText('Ten always-on agents observe the perception layer and act inside policy bounds. They triage alarms, shed load, draft renewals, dispatch vendors, and compile ESG. Every action is logged and reversible.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.9,
    fontFace: FONT_BODY, fontSize: 13, color: C.text2,
  });

  // KPI strip
  const kpis = [
    { label: 'DEPLOYED',    value: '10' },
    { label: 'ACTIONS / HR', value: '142' },
    { label: 'RESOLUTIONS', value: '83%' },
    { label: 'AVG LATENCY', value: '4.2s' },
  ];
  kpis.forEach((k, i) => {
    addKpi(slide, { x: PAD + i * 3.1, y: 2.95, w: 3.0, label: k.label, value: k.value });
  });

  // Agent grid
  const agents = [
    'HVAC_OPTIMIZER',  'INCIDENT_TRIAGE',  'TENANT_OPS',
    'OCCUPANCY_PRED',  'WORK_ORDER',       'ESG_REPORTER',
    'SECURITY_VISION', 'ENERGY_FORECAST',  'VENDOR_SLA',  'IAQ_MONITOR',
  ];
  const startY = 4.25;
  agents.forEach((a, i) => {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const x = PAD + col * 2.47;
    const y = startY + row * 0.85;
    addPanel(slide, { x, y, w: 2.35, h: 0.7, fill: C.elevated });
    slide.addShape('rect', { x, y, w: 0.06, h: 0.7, fill: { color: C.cyan }, line: { color: C.cyan, width: 0 } });
    slide.addText(a, {
      x: x + 0.15, y: y + 0.18, w: 2.15, h: 0.4,
      fontFace: FONT_MONO, fontSize: 10, color: C.text, bold: true, charSpacing: 2,
    });
  });

  // Sample log line
  addPanel(slide, { x: PAD, y: 6.05, w: W - PAD * 2, h: 0.55, fill: C.void, border: C.green });
  slide.addText('14:31:08  HVAC_OPTIMIZER  ·  Reduced chiller load on TRT-28 floors 30\u201342  \u2192  \u22128.2% kW', {
    x: PAD + 0.15, y: 6.12, w: W - PAD * 2 - 0.3, h: 0.4,
    fontFace: FONT_MONO, fontSize: 11, color: C.green,
  });
}

// ============================================================================
// SLIDE 7 — Sensing fabric
// ============================================================================
{
  const slide = newSlide({
    title: 'The sensing fabric — what the perception layer hears',
    hud: '// 07 · PERCEPTION INPUTS',
  });

  slide.addText('Three classes of physical input feed the platform. Each is open to AG\u2019s existing infrastructure (cameras, BMS) and extensible with our own first-party hardware.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.7,
    fontFace: FONT_BODY, fontSize: 13, color: C.text2,
  });

  const fabrics = [
    {
      tag: 'SPACE READER',
      sub: 'WiFi-CSI presence mesh',
      body: '5\u00D7 ESP32-WROOM-32U nodes stream channel-state information over UDP. Detects motion, occupancy, and through-wall presence — without cameras, without wearables.',
      bullets: ['Cameraless · privacy-safe', 'Room-level granularity', 'HVAC + security trigger'],
      color: C.cyan,
    },
    {
      tag: 'VIDEO ANALYTIC',
      sub: 'Computer vision on existing CCTV',
      body: 'Pacific Place\u2019s existing camera network powers people counting, dwell, trajectory flow, and product-ranking heatmaps. Output streams into the same anomaly bus.',
      bullets: ['People counting · ingress / egress', 'Trajectory + dwell maps', 'Product-ranking analytics'],
      color: C.amber,
    },
    {
      tag: 'IOT TELEMETRY',
      sub: 'HVAC · Electrical · Water · Access',
      body: 'BACnet / Modbus / MQTT bridges normalize every chiller, AHU, switchgear, water meter, and card reader into one schema. Live tick at 5s; SSE to the dashboard.',
      bullets: ['BACnet · Modbus · MQTT', 'Per-floor metering', 'Live 5s tick · SSE feed'],
      color: C.green,
    },
  ];
  fabrics.forEach((f, i) => {
    const x = PAD + i * 4.15;
    const y = 3.05;
    addPanel(slide, { x, y, w: 3.95, h: 3.65, fill: C.panel, border: f.color });
    addBorderRule(slide, { x, y, w: 3.95, h: 0.06, color: f.color });
    slide.addText(f.tag, {
      x: x + 0.2, y: y + 0.18, w: 3.6, h: 0.3,
      fontFace: FONT_MONO, fontSize: 11, color: f.color, bold: true, charSpacing: 4,
    });
    slide.addText(f.sub, {
      x: x + 0.2, y: y + 0.5, w: 3.6, h: 0.4,
      fontFace: FONT_DISPLAY, fontSize: 16, bold: true, color: C.text,
    });
    slide.addText(f.body, {
      x: x + 0.2, y: y + 1.0, w: 3.6, h: 1.5,
      fontFace: FONT_BODY, fontSize: 11, color: C.text2,
    });
    slide.addText(f.bullets.map(b => `\u25B8  ${b}`).join('\n'), {
      x: x + 0.2, y: y + 2.55, w: 3.6, h: 1.0,
      fontFace: FONT_MONO, fontSize: 10, color: C.cyan300, paraSpaceAfter: 2,
    });
  });
}

// ============================================================================
// SLIDE 8 — Energy & ESG
// ============================================================================
{
  const slide = newSlide({
    title: 'Energy, carbon, and the GRESB-ready ledger',
    hud: '// 08 · ENERGY · ESG',
  });

  slide.addText('A live energy model spans PLN grid, on-site solar, cogen, DG, and storage. Peak-shaving and tariff-window scheduling are computed continuously; carbon and water disclosures stay GRESB-aligned automatically.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.9,
    fontFace: FONT_BODY, fontSize: 13, color: C.text2,
  });

  // KPIs
  const kpis = [
    { label: 'PORTFOLIO LOAD', value: '28.4 MW' },
    { label: 'DAILY CARBON',   value: '184 tCO\u2082' },
    { label: 'COST / DAY',     value: 'IDR 412 M' },
    { label: 'ESG SCORE',      value: '78' },
  ];
  kpis.forEach((k, i) => {
    addKpi(slide, { x: PAD + i * 3.1, y: 2.95, w: 3.0, label: k.label, value: k.value });
  });

  // Source mix bar
  const mixY = 4.3;
  addPanel(slide, { x: PAD, y: mixY, w: 7.5, h: 2.4, fill: C.elevated });
  slide.addText('// SOURCE MIX · LIVE', {
    x: PAD + 0.2, y: mixY + 0.15, w: 6, h: 0.3,
    fontFace: FONT_MONO, fontSize: 10, color: C.cyan, charSpacing: 3, bold: true,
  });
  const mix = [
    { name: 'PLN Grid', pct: 64, color: C.cyan },
    { name: 'Solar',    pct: 14, color: C.green },
    { name: 'Cogen',    pct: 8,  color: C.amber },
    { name: 'DG',       pct: 8,  color: C.red },
    { name: 'Storage',  pct: 6,  color: C.purple },
  ];
  let cursor = PAD + 0.3;
  const barW = 7.1;
  const barY = mixY + 0.7;
  mix.forEach((m) => {
    const w = (m.pct / 100) * barW;
    slide.addShape('rect', { x: cursor, y: barY, w, h: 0.55, fill: { color: m.color }, line: { color: m.color, width: 0 } });
    cursor += w;
  });
  mix.forEach((m, i) => {
    const y = barY + 0.85 + i * 0.25;
    slide.addShape('rect', { x: PAD + 0.3, y: y + 0.05, w: 0.18, h: 0.18, fill: { color: m.color }, line: { color: m.color, width: 0 } });
    slide.addText(`${m.name}`, {
      x: PAD + 0.55, y, w: 2.2, h: 0.25,
      fontFace: FONT_BODY, fontSize: 11, color: C.text,
    });
    slide.addText(`${m.pct}%`, {
      x: PAD + 2.6, y, w: 0.6, h: 0.25,
      fontFace: FONT_MONO, fontSize: 11, color: C.cyan300, bold: true,
    });
  });

  // Right capability cards
  const rightX = PAD + 8.1;
  const caps = [
    { h: 'PEAK SHAVING',    d: 'Pre-cool + DG staging cuts peak demand window.' },
    { h: 'TARIFF ARBITRAGE', d: 'Schedule heavy loads into PLN off-peak hours.' },
    { h: 'CARBON LEDGER',   d: 'Per-asset tCO\u2082 with GRESB-aligned export.' },
    { h: 'AUDIT TRAIL',     d: 'Every kWh and offset signed and replayable.' },
  ];
  caps.forEach((c, i) => {
    const y = 4.3 + i * 0.6;
    addPanel(slide, { x: rightX, y, w: 4.7, h: 0.55 });
    slide.addText(c.h, {
      x: rightX + 0.15, y: y + 0.05, w: 1.7, h: 0.45,
      fontFace: FONT_MONO, fontSize: 10, color: C.cyan, bold: true, charSpacing: 2,
    });
    slide.addText(c.d, {
      x: rightX + 1.85, y: y + 0.08, w: 2.7, h: 0.4,
      fontFace: FONT_BODY, fontSize: 10, color: C.text2,
    });
  });
}

// ============================================================================
// SLIDE 9 — Maintenance / CMMS
// ============================================================================
{
  const slide = newSlide({
    title: 'Maintenance that closes itself',
    hud: '// 09 · WORK ORDERS · CMMS',
  });

  slide.addText('Every alarm becomes a ticket. Every ticket has an SLA. The work-order lifecycle is fully orchestrated — from anomaly detection to vendor dispatch to penalty flagging — and visible to executives in real time.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.85,
    fontFace: FONT_BODY, fontSize: 13, color: C.text2,
  });

  // Lifecycle pipeline
  const stages = ['CREATED', 'TRIAGED', 'DISPATCHED', 'IN_PROGRESS', 'CLOSED'];
  const pipeY = 3.05;
  const stageW = 2.3;
  const gap = 0.25;
  stages.forEach((s, i) => {
    const x = PAD + i * (stageW + gap);
    addPanel(slide, { x, y: pipeY, w: stageW, h: 0.8, fill: C.elevated, border: C.cyan });
    slide.addText(s, {
      x: x + 0.05, y: pipeY + 0.22, w: stageW - 0.1, h: 0.4,
      fontFace: FONT_MONO, fontSize: 12, color: C.cyan, bold: true, align: 'center', charSpacing: 3,
    });
    if (i < stages.length - 1) {
      slide.addText('\u25B6', {
        x: x + stageW + 0.02, y: pipeY + 0.2, w: gap, h: 0.4,
        fontFace: FONT_MONO, fontSize: 14, color: C.cyan, align: 'center',
      });
    }
  });

  // Sample WO table
  const tblY = 4.2;
  addPanel(slide, { x: PAD, y: tblY, w: W - PAD * 2, h: 2.55, fill: C.panel });
  slide.addText('// LIVE WORK ORDERS · SAMPLE', {
    x: PAD + 0.15, y: tblY + 0.1, w: 6, h: 0.3,
    fontFace: FONT_MONO, fontSize: 10, color: C.cyan, bold: true, charSpacing: 3,
  });

  const headers = ['ID', 'BLDG', 'SUBJECT', 'PRI', 'AGE', 'VENDOR', 'STATUS'];
  const colWs = [1.0, 0.95, 4.6, 0.6, 0.7, 2.1, 1.65];
  const colXs = [];
  let xc = PAD + 0.15;
  colWs.forEach((w) => { colXs.push(xc); xc += w; });
  headers.forEach((h, i) => {
    slide.addText(h, {
      x: colXs[i], y: tblY + 0.45, w: colWs[i], h: 0.3,
      fontFace: FONT_MONO, fontSize: 9, color: C.text2, bold: true, charSpacing: 3,
    });
  });
  addBorderRule(slide, { x: PAD + 0.15, y: tblY + 0.78, w: W - PAD * 2 - 0.3, h: 0.02, color: C.cyanDim });

  const rows = [
    ['WO-2381', 'TRT-28', 'Elevator #4 — vibration L30\u201342', 'P2', '38m', 'Otis Indonesia', 'IN_PROGRESS', C.amber],
    ['WO-2378', 'AGB-01', 'AHU-2 belt slip — L24',             'P2', '2h',  'Trane Asia',     'DISPATCHED',  C.cyan],
    ['WO-2374', 'EQT-09', 'Cooling tower 3 — pH drift',        'P3', '6h',  'PT Triguna',     'OVERDUE',     C.red],
    ['WO-2371', 'PPO-04', 'Card reader fault — Gate B2',       'P3', '8h',  'HID Mitra',      'SCHEDULED',   C.navy],
    ['WO-2365', 'ENG-14', 'BMS panel comms loss — Sub-2',      'P1', '14h', 'Siemens BT',     'OVERDUE',     C.red],
  ];
  rows.forEach((r, i) => {
    const y = tblY + 0.9 + i * 0.32;
    const statusColor = r[7];
    for (let c = 0; c < 7; c++) {
      slide.addText(String(r[c]), {
        x: colXs[c], y, w: colWs[c], h: 0.28,
        fontFace: FONT_MONO, fontSize: 10, color: c === 6 ? statusColor : C.text,
        bold: c === 6,
      });
    }
  });
}

// ============================================================================
// SLIDE 10 — Tailored to the AG portfolio
// ============================================================================
{
  const slide = newSlide({
    title: 'Tailored to the Artha Graha portfolio',
    hud: '// 10 · AG PORTFOLIO FIT',
  });

  slide.addText('Four AG-owned assets cluster inside one walkable SCBD block. CentaurOps operates them as a single estate — with module emphasis tuned to each asset class.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 0.8,
    fontFace: FONT_BODY, fontSize: 13, color: C.text2,
  });

  const buildings = [
    {
      code: 'AGB-01',
      name: 'Artha Graha Building',
      meta: 'OFFICE · 35F · 64,200 m\u00B2 · SCBD Lot 26',
      angle: 'Tenant ops + security: lease-renewal foresight, tailgating detection, IAQ for L24 trading floors.',
      tag: 'HQ · OFFICE',
      color: C.cyan,
    },
    {
      code: 'PPM-03',
      name: 'Pacific Place Mall',
      meta: 'RETAIL · 6F · 155,000 m\u00B2 · 312 tenants',
      angle: 'Video analytic + occupancy: footfall, dwell, trajectory flow, product ranking — feed retail tenants.',
      tag: 'RETAIL',
      color: C.amber,
    },
    {
      code: 'PPO-04',
      name: 'Pacific Place Office',
      meta: 'OFFICE · 39F · 85,400 m\u00B2 · 31 tenants',
      angle: 'Energy + occupancy prediction: HVAC staging on footfall forecast; tariff-window load shifting.',
      tag: 'OFFICE',
      color: C.green,
    },
    {
      code: 'RCJ-05',
      name: 'The Ritz-Carlton',
      meta: 'HOTEL · 25F · 42,800 m\u00B2 · Pacific Place',
      angle: 'IAQ + guest experience: per-floor CO\u2082, water quality, silent maintenance routing, ESG ledger.',
      tag: 'HOTEL',
      color: C.purple,
    },
  ];
  buildings.forEach((b, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = PAD + col * 6.15;
    const y = 3.0 + row * 1.85;
    addPanel(slide, { x, y, w: 5.95, h: 1.7, fill: C.elevated, border: b.color });
    addBorderRule(slide, { x, y, w: 5.95, h: 0.05, color: b.color });
    slide.addText(b.code, {
      x: x + 0.2, y: y + 0.18, w: 1.8, h: 0.35,
      fontFace: FONT_MONO, fontSize: 12, color: b.color, bold: true, charSpacing: 3,
    });
    slide.addText(b.tag, {
      x: x + 4.0, y: y + 0.18, w: 1.85, h: 0.3,
      fontFace: FONT_MONO, fontSize: 9, color: C.text2, charSpacing: 3, align: 'right', bold: true,
    });
    slide.addText(b.name, {
      x: x + 0.2, y: y + 0.5, w: 5.55, h: 0.4,
      fontFace: FONT_DISPLAY, fontSize: 18, bold: true, color: C.text,
    });
    slide.addText(b.meta, {
      x: x + 0.2, y: y + 0.88, w: 5.55, h: 0.3,
      fontFace: FONT_MONO, fontSize: 10, color: C.cyan300, charSpacing: 2,
    });
    slide.addText(b.angle, {
      x: x + 0.2, y: y + 1.15, w: 5.55, h: 0.55,
      fontFace: FONT_BODY, fontSize: 11, color: C.text2,
    });
  });
}

// ============================================================================
// SLIDE 11 — Outcomes & roadmap
// ============================================================================
{
  const slide = newSlide({
    title: 'Outcomes and a 16-week path to live',
    hud: '// 11 · OUTCOMES · ROADMAP',
  });

  // Outcomes (left)
  addPanel(slide, { x: PAD, y: BODY_Y, w: 6.0, h: 4.85, fill: C.panel });
  slide.addText('// TARGET OUTCOMES', {
    x: PAD + 0.2, y: BODY_Y + 0.15, w: 5.6, h: 0.3,
    fontFace: FONT_MONO, fontSize: 11, color: C.cyan, bold: true, charSpacing: 3,
  });
  const outcomes = [
    { k: '8–15%', v: 'energy savings via AI load + tariff optimization' },
    { k: '< 1 min', v: 'incident triage from anomaly to assigned vendor' },
    { k: '24 / 7', v: 'autonomous NOC — agents close routine actions' },
    { k: '+ early', v: 'lease-renewal signals surfaced before churn' },
    { k: 'GRESB', v: 'auditable carbon, water, occupancy ledger' },
    { k: 'one screen', v: 'portfolio command for AGB-01, PPM-03, PPO-04, RCJ-05' },
  ];
  outcomes.forEach((o, i) => {
    const y = BODY_Y + 0.55 + i * 0.65;
    slide.addText(o.k, {
      x: PAD + 0.2, y, w: 1.5, h: 0.5,
      fontFace: FONT_DISPLAY, fontSize: 22, bold: true, color: C.cyan,
    });
    slide.addText(o.v, {
      x: PAD + 1.85, y: y + 0.1, w: 4.0, h: 0.55,
      fontFace: FONT_BODY, fontSize: 12, color: C.text2,
    });
  });

  // Roadmap (right) — 3 phases
  addPanel(slide, { x: PAD + 6.3, y: BODY_Y, w: 6.5, h: 4.85, fill: C.panel });
  slide.addText('// ROLLOUT · 16 WEEKS', {
    x: PAD + 6.5, y: BODY_Y + 0.15, w: 6.0, h: 0.3,
    fontFace: FONT_MONO, fontSize: 11, color: C.cyan, bold: true, charSpacing: 3,
  });
  const phases = [
    { ph: 'PHASE 01', wk: 'WK 1–4',  t: 'Telemetry connect',         d: 'Bridge BMS, meters, CCTV from PPM-03 + PPO-04 into the unified bus.' },
    { ph: 'PHASE 02', wk: 'WK 5–10', t: 'Twin + agents live',        d: 'Stand up Spatial Twin, deploy HVAC / Incident / ESG agents, train ops.' },
    { ph: 'PHASE 03', wk: 'WK 11–16', t: 'Ops handover · expand',    d: 'Add AGB-01 and RCJ-05. Move AG ops onto CentaurOps as system of record.' },
  ];
  phases.forEach((p, i) => {
    const y = BODY_Y + 0.55 + i * 1.45;
    addPanel(slide, { x: PAD + 6.5, y, w: 6.1, h: 1.3, fill: C.elevated, border: C.cyan });
    addBorderRule(slide, { x: PAD + 6.5, y, w: 6.1, h: 0.04, color: C.cyan });
    slide.addText(p.ph, {
      x: PAD + 6.65, y: y + 0.15, w: 1.3, h: 0.3,
      fontFace: FONT_MONO, fontSize: 11, color: C.cyan, bold: true, charSpacing: 3,
    });
    slide.addText(p.wk, {
      x: PAD + 10.9, y: y + 0.15, w: 1.65, h: 0.3,
      fontFace: FONT_MONO, fontSize: 10, color: C.text2, align: 'right', charSpacing: 2,
    });
    slide.addText(p.t, {
      x: PAD + 6.65, y: y + 0.45, w: 5.85, h: 0.4,
      fontFace: FONT_DISPLAY, fontSize: 15, bold: true, color: C.text,
    });
    slide.addText(p.d, {
      x: PAD + 6.65, y: y + 0.82, w: 5.85, h: 0.4,
      fontFace: FONT_BODY, fontSize: 11, color: C.text2,
    });
  });
}

// ============================================================================
// SLIDE 12 — The ask + contact
// ============================================================================
{
  const slide = newSlide({
    title: 'The ask',
    hud: '// 12 · NEXT STEP',
  });

  slide.addText('Start where the data density is highest. Pilot CentaurOps across the Pacific Place complex (PPM-03 + PPO-04), prove the perception layer end-to-end, then extend to AGB-01 and RCJ-05.', {
    x: PAD, y: BODY_Y, w: W - PAD * 2, h: 1.1,
    fontFace: FONT_BODY, fontSize: 16, color: C.text,
  });

  // Pilot scope card
  addPanel(slide, { x: PAD, y: 3.1, w: 6.0, h: 3.5, fill: C.elevated, border: C.cyan });
  addBorderRule(slide, { x: PAD, y: 3.1, w: 6.0, h: 0.06 });
  slide.addText('// PILOT SCOPE', {
    x: PAD + 0.2, y: 3.25, w: 5.6, h: 0.3,
    fontFace: FONT_MONO, fontSize: 11, color: C.cyan, bold: true, charSpacing: 3,
  });
  const scope = [
    'PPM-03 · Pacific Place Mall — video analytic + footfall',
    'PPO-04 · Pacific Place Office — energy + occupancy',
    'Spatial Twin of the SCBD block',
    'Agents: HVAC · Incident triage · ESG · Vendor SLA',
    'Live command center for AG ops + executives',
    '16-week delivery · single accountable team',
  ];
  scope.forEach((s, i) => {
    slide.addText(`\u25B8  ${s}`, {
      x: PAD + 0.2, y: 3.6 + i * 0.4, w: 5.6, h: 0.35,
      fontFace: FONT_BODY, fontSize: 13, color: C.text2,
    });
  });

  // Contact card
  addPanel(slide, { x: PAD + 6.3, y: 3.1, w: 6.5, h: 3.5, fill: C.panel, border: C.cyan });
  slide.addText('// CONTACT', {
    x: PAD + 6.5, y: 3.25, w: 6.0, h: 0.3,
    fontFace: FONT_MONO, fontSize: 11, color: C.cyan, bold: true, charSpacing: 3,
  });
  slide.addText('vektor.international', {
    x: PAD + 6.5, y: 3.65, w: 6.0, h: 0.6,
    fontFace: FONT_DISPLAY, fontSize: 26, bold: true, color: C.text,
  });
  slide.addText('Builders of CentaurOps. Headquartered in Jakarta.', {
    x: PAD + 6.5, y: 4.25, w: 6.0, h: 0.4,
    fontFace: FONT_BODY, fontSize: 12, color: C.text2,
  });
  addBorderRule(slide, { x: PAD + 6.5, y: 4.7, w: 5.0, h: 0.02, color: C.cyanDim });
  slide.addText('ekki@vektor.international', {
    x: PAD + 6.5, y: 4.85, w: 6.0, h: 0.4,
    fontFace: FONT_MONO, fontSize: 13, color: C.cyan300, charSpacing: 2,
  });
  slide.addText('centaurops.com', {
    x: PAD + 6.5, y: 5.25, w: 6.0, h: 0.4,
    fontFace: FONT_MONO, fontSize: 13, color: C.cyan300, charSpacing: 2,
  });
  slide.addText('// THE PHYSICAL PERCEPTION LAYER', {
    x: PAD + 6.5, y: 5.95, w: 6.0, h: 0.3,
    fontFace: FONT_MONO, fontSize: 10, color: C.cyan, bold: true, charSpacing: 4,
  });
}

// --- Write file -------------------------------------------------------------
mkdirSync(dirname(OUT_PATH), { recursive: true });
await pres.writeFile({ fileName: OUT_PATH });
console.log(`\u2713 Deck written: ${OUT_PATH}`);
