// data.jsx — mock data for Artha Graha BMS

// Real Artha Graha Network properties (Jakarta SCBD / Mega Kuningan)
const ALL_BUILDINGS = [
  {
    id: 'agb',
    code: 'AGB-01',
    name: 'Artha Graha Building',
    location: 'SCBD Lot 26',
    type: 'OFFICE',
    floors: 35, builtYear: 1992, grossArea: '64,200',
    silhouette: 'office_slab',
    base: { occupancy: 92, energy: 4180, water: 142, hvac: 'NOM', co2: 612, alerts: 1, wo: 7, tenants: 42, leaseExpDays: 14 },
    floorAlerts: [{ floor: 24, kind: 'hvac' }],
  },
  {
    id: 'eqt',
    code: 'EQT-09',
    name: 'Equity Tower',
    location: 'SCBD Lot 9',
    type: 'OFFICE',
    floors: 49, builtYear: 2010, grossArea: '128,000',
    silhouette: 'office_spire',
    base: { occupancy: 88, energy: 6240, water: 188, hvac: 'NOM', co2: 698, alerts: 2, wo: 11, tenants: 58, leaseExpDays: 33 },
    floorAlerts: [{ floor: 38, kind: 'sec' }, { floor: 12, kind: 'fire' }],
  },
  {
    id: 'pp',
    code: 'PPM-03',
    name: 'Pacific Place Mall',
    location: 'SCBD Lot 3–5',
    type: 'RETAIL',
    floors: 6, builtYear: 2007, grossArea: '155,000',
    silhouette: 'retail_podium',
    base: { occupancy: 78, energy: 8920, water: 412, hvac: 'NOM', co2: 740, alerts: 0, wo: 14, tenants: 312, leaseExpDays: 7 },
    floorAlerts: [],
  },
  {
    id: 'ppo',
    code: 'PPO-04',
    name: 'Pacific Place Office',
    location: 'SCBD Lot 3–5',
    type: 'OFFICE',
    floors: 39, builtYear: 2008, grossArea: '85,400',
    silhouette: 'office_curve',
    base: { occupancy: 95, energy: 5104, water: 165, hvac: 'NOM', co2: 645, alerts: 1, wo: 6, tenants: 31, leaseExpDays: 22 },
    floorAlerts: [{ floor: 30, kind: 'elev' }],
  },
  {
    id: 'rcj',
    code: 'RCJ-05',
    name: 'The Ritz-Carlton',
    location: 'Pacific Place',
    type: 'HOTEL',
    floors: 25, builtYear: 2008, grossArea: '42,800',
    silhouette: 'hotel_tower',
    base: { occupancy: 84, energy: 3620, water: 528, hvac: 'NOM', co2: 580, alerts: 0, wo: 9, tenants: 1, leaseExpDays: 0 },
    floorAlerts: [],
  },
  {
    id: 'trt',
    code: 'TRT-28',
    name: 'Treasury Tower',
    location: 'SCBD Lot 28',
    type: 'OFFICE',
    floors: 56, builtYear: 2018, grossArea: '156,000',
    silhouette: 'office_glass',
    base: { occupancy: 90, energy: 7280, water: 215, hvac: 'NOM', co2: 672, alerts: 3, wo: 12, tenants: 64, leaseExpDays: 41 },
    floorAlerts: [{ floor: 44, kind: 'hvac' }, { floor: 18, kind: 'sec' }, { floor: 52, kind: 'fire' }],
  },
  {
    id: 'eng',
    code: 'ENG-14',
    name: 'The Energy Tower',
    location: 'SCBD Lot 11A',
    type: 'OFFICE',
    floors: 42, builtYear: 2012, grossArea: '98,200',
    silhouette: 'office_finned',
    base: { occupancy: 86, energy: 5680, water: 178, hvac: 'NOM', co2: 658, alerts: 1, wo: 8, tenants: 39, leaseExpDays: 19 },
    floorAlerts: [{ floor: 28, kind: 'elev' }],
  },
  {
    id: 'jwm',
    code: 'JWM-MK',
    name: 'JW Marriott',
    location: 'Mega Kuningan',
    type: 'HOTEL',
    floors: 33, builtYear: 2002, grossArea: '58,700',
    silhouette: 'hotel_round',
    base: { occupancy: 79, energy: 3940, water: 612, hvac: 'NOM', co2: 595, alerts: 0, wo: 5, tenants: 1, leaseExpDays: 0 },
    floorAlerts: [],
  },
];

// Day/night scenario multipliers
const SCENARIOS = {
  dawn:  { label: '06:42 LOCAL · DAWN',     occMul: 0.35, eMul: 0.55, alertMul: 1.0, baseHour: 6 },
  day:   { label: '11:08 LOCAL · DAY OPS',  occMul: 1.00, eMul: 1.00, alertMul: 1.0, baseHour: 11 },
  peak:  { label: '14:30 LOCAL · PEAK',     occMul: 1.05, eMul: 1.18, alertMul: 1.2, baseHour: 14 },
  dusk:  { label: '18:55 LOCAL · DUSK',     occMul: 0.62, eMul: 0.78, alertMul: 1.0, baseHour: 19 },
  night: { label: '23:14 LOCAL · NIGHT',    occMul: 0.12, eMul: 0.34, alertMul: 0.7, baseHour: 23 },
};

// Apply scenario + severity to building base
function projectBuildings(buildings, scenario, severity) {
  const s = SCENARIOS[scenario] || SCENARIOS.day;
  return buildings.map(b => {
    const occ = Math.max(2, Math.min(99, Math.round(b.base.occupancy * s.occMul)));
    const energy = Math.round(b.base.energy * s.eMul);
    const water = Math.round(b.base.water * (0.5 + s.occMul * 0.6));
    const co2 = Math.max(380, Math.round(b.base.co2 * (0.7 + s.occMul * 0.4)));
    // Alerts scale by severity (0..3) — 0 is calm, 3 is critical
    const alertMul = [0.3, 1.0, 1.8, 3.2][severity] ?? 1.0;
    const alerts = Math.round(b.base.alerts * alertMul * s.alertMul);
    // Pad floor alerts in higher severity
    const extraAlerts = severity >= 2
      ? [{ floor: Math.min(b.floors-2, b.floors - 8), kind: 'hvac' }]
      : [];
    return { ...b, live: { occ, energy, water, co2, alerts, wo: b.base.wo, tenants: b.base.tenants, leaseExpDays: b.base.leaseExpDays }, floorAlerts: [...b.floorAlerts, ...(severity>=3 ? extraAlerts : [])] };
  });
}

// 24h energy curve for chart (kW)
function energyCurve(scenario) {
  const s = SCENARIOS[scenario] || SCENARIOS.day;
  // base 24h shape — low at night, ramp 6-9, plateau 10-17, drop 19-22
  const shape = [0.28,0.26,0.25,0.25,0.27,0.32,0.48,0.74,0.92,1.00,1.04,1.06,1.04,1.08,1.10,1.08,1.04,0.95,0.78,0.62,0.50,0.42,0.36,0.32];
  return shape.map((v, h) => ({ h, kw: Math.round(28400 * v * (0.85 + s.eMul*0.2)) }));
}

// Aggregate KPIs across visible buildings
function portfolioKPIs(visible) {
  const total = visible.reduce((a, b) => ({
    occ: a.occ + b.live.occ * (parseInt(b.grossArea.replace(/,/g,'')) || 0),
    area: a.area + (parseInt(b.grossArea.replace(/,/g,'')) || 0),
    energy: a.energy + b.live.energy,
    water: a.water + b.live.water,
    alerts: a.alerts + b.live.alerts,
    wo: a.wo + b.live.wo,
    tenants: a.tenants + b.live.tenants,
    leaseExp: a.leaseExp + (b.live.leaseExpDays > 0 && b.live.leaseExpDays <= 30 ? 1 : 0),
  }), { occ: 0, area: 0, energy: 0, water: 0, alerts: 0, wo: 0, tenants: 0, leaseExp: 0 });
  return {
    occPct: Math.round(total.occ / Math.max(1, total.area)),
    grossArea: total.area,
    energyKW: total.energy,
    energyMWh: (total.energy * 24 / 1000).toFixed(1),
    water: total.water,
    alerts: total.alerts,
    wo: total.wo,
    tenants: total.tenants,
    expSoon: total.leaseExp,
    esg: 78, // composite ESG score
  };
}

// Recent agent activity feed
const AGENT_FEED = [
  { t: '14:31:08', agent: 'HVAC_OPTIMIZER',   action: 'Reduced chiller load on TRT-28 floors 30–42', impact: '−8.2% kW', sev: 'ok' },
  { t: '14:28:44', agent: 'INCIDENT_TRIAGE',  action: 'Triaged smoke alarm EQT-09 L12 → false positive, IAQ flag', impact: 'CLEARED', sev: 'ok' },
  { t: '14:25:11', agent: 'TENANT_OPS',       action: 'Drafted renewal proposal for PT Astra Mitra (PPO-04 L18)', impact: 'AWAITING', sev: 'wait' },
  { t: '14:22:50', agent: 'OCCUPANCY_PRED',   action: 'Forecast +12% footfall PPM-03 17:00–19:00, staged AHU-3 pre-cool', impact: 'STAGED', sev: 'ok' },
  { t: '14:19:33', agent: 'WORK_ORDER',       action: 'Dispatched WO-2381 — elevator #4 vibration TRT-28', impact: 'VENDOR ETA 38m', sev: 'wait' },
  { t: '14:17:02', agent: 'ESG_REPORTER',     action: 'Compiled Q2 GRESB submission draft for portfolio', impact: 'READY', sev: 'ok' },
  { t: '14:12:48', agent: 'SECURITY_VISION',  action: 'Detected tailgating event AGB-01 Gate 3 — escalated', impact: 'ESCALATED', sev: 'alert' },
  { t: '14:09:17', agent: 'ENERGY_FORECAST',  action: 'Predicted PLN demand spike 16:30 — staged DG-2 standby', impact: 'STAGED', sev: 'wait' },
  { t: '14:05:52', agent: 'VENDOR_SLA',       action: 'Flagged PT Triguna over SLA on WO-2374 (cooling tower)', impact: 'PENALTY', sev: 'alert' },
  { t: '14:02:18', agent: 'IAQ_MONITOR',      action: 'CO₂ trending above 800ppm AGB-01 L24 — boosted OAU-2', impact: '−45ppm', sev: 'ok' },
];

// Work orders
const WORK_ORDERS = [
  { id: 'WO-2381', bld: 'TRT-28', subj: 'Elevator #4 — vibration L30–42',   pri: 'P2', age: '38m', vendor: 'Otis Indonesia',     stat: 'IN_PROGRESS' },
  { id: 'WO-2378', bld: 'AGB-01', subj: 'AHU-2 belt slip — L24',            pri: 'P2', age: '2h',  vendor: 'Trane Asia',         stat: 'DISPATCHED'  },
  { id: 'WO-2374', bld: 'EQT-09', subj: 'Cooling tower 3 — pH drift',       pri: 'P3', age: '6h',  vendor: 'PT Triguna',         stat: 'OVERDUE'     },
  { id: 'WO-2371', bld: 'PPO-04', subj: 'Card reader fault — Gate B2',      pri: 'P3', age: '8h',  vendor: 'HID Mitra',          stat: 'SCHEDULED'   },
  { id: 'WO-2369', bld: 'TRT-28', subj: 'CCTV-118 offline — L52 lobby',     pri: 'P2', age: '11h', vendor: 'Axis Indonesia',     stat: 'IN_PROGRESS' },
  { id: 'WO-2365', bld: 'ENG-14', subj: 'BMS panel comms loss — Sub-2',     pri: 'P1', age: '14h', vendor: 'Siemens BT',         stat: 'OVERDUE'     },
];

// Tenant highlights (expiring leases + arrears)
const TENANTS = [
  { name: 'PT Astra Mitra Ventura', bld: 'PPO-04', floor: 'L18',     area: '1,240 m²', expires: 'D-7',  arrears: 0,   risk: 'ok' },
  { name: 'Standard Chartered ID',  bld: 'EQT-09', floor: 'L31–33',  area: '4,820 m²', expires: 'D-22', arrears: 0,   risk: 'ok' },
  { name: 'PT Nusantara Energi',    bld: 'AGB-01', floor: 'L14',     area: '780 m²',   expires: 'D-14', arrears: 1.4, risk: 'warn' },
  { name: 'Mandiri Capital',        bld: 'TRT-28', floor: 'L41–42',  area: '3,180 m²', expires: 'D-41', arrears: 0,   risk: 'ok' },
  { name: 'Gojek Indonesia',        bld: 'EQT-09', floor: 'L44–47',  area: '7,400 m²', expires: 'D-88', arrears: 0,   risk: 'ok' },
  { name: 'PT Bumi Anugrah',        bld: 'ENG-14', floor: 'L09',     area: '520 m²',   expires: 'D-9',  arrears: 4.2, risk: 'alert' },
];

// Vendor SLA tracking
const VENDORS = [
  { name: 'Trane Asia',         scope: 'HVAC · chillers',      sla: 98.4, mtbr: '2.1h', incOpen: 2, status: 'ok'    },
  { name: 'Otis Indonesia',     scope: 'Elevators · escalator', sla: 96.7, mtbr: '3.4h', incOpen: 3, status: 'ok'    },
  { name: 'Siemens BT',         scope: 'BMS · fire',           sla: 99.1, mtbr: '1.6h', incOpen: 1, status: 'ok'    },
  { name: 'PT Triguna',         scope: 'Water · cooling',      sla: 89.2, mtbr: '6.8h', incOpen: 4, status: 'warn'  },
  { name: 'Axis Indonesia',     scope: 'CCTV · access',        sla: 97.0, mtbr: '2.8h', incOpen: 2, status: 'ok'    },
  { name: 'PT Karya Listrik',   scope: 'Electrical · DG',      sla: 94.8, mtbr: '4.2h', incOpen: 1, status: 'warn'  },
];

// Live alert ticker
const ALERT_TICKER = [
  { sev: 'alert', code: 'SEC-018', bld: 'AGB-01', msg: 'Tailgating event Gate 3 — 2 unbadged ingress', t: '14:12' },
  { sev: 'warn',  code: 'HVA-204', bld: 'TRT-28', msg: 'CO₂ exceeding setpoint L44 — 1080 ppm',          t: '14:08' },
  { sev: 'warn',  code: 'WTR-077', bld: 'EQT-09', msg: 'Cooling tower 3 pH drift — 8.9',                  t: '13:54' },
  { sev: 'alert', code: 'ELV-031', bld: 'TRT-28', msg: 'Elevator #4 vibration > threshold',               t: '13:42' },
  { sev: 'info',  code: 'ENE-112', bld: 'ENG-14', msg: 'PLN demand forecast +18% by 16:30',               t: '13:30' },
];

window.AGRAHA_DATA = {
  ALL_BUILDINGS, SCENARIOS, projectBuildings, energyCurve, portfolioKPIs,
  AGENT_FEED, WORK_ORDERS, TENANTS, VENDORS, ALERT_TICKER,
};
