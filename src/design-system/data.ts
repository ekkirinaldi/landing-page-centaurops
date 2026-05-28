import type { Building, BuildingCoords, BuildingFootprint, MapAreaPoi, ProjectedBuilding } from '../types/building';
import type { WorkOrder } from '../types/workorder';
import type { AlertTicker, AgentFeedItem } from '../types/alert';

export const ALL_BUILDINGS: Building[] = [
  {
    id: 'agb', code: 'AGB-01', name: 'Artha Graha Building', location: 'SCBD Lot 26',
    type: 'OFFICE', floors: 35, builtYear: 1992, grossArea: '64,200', silhouette: 'office_slab',
    base: { occupancy: 92, energy: 4180, water: 142, hvac: 'NOM', co2: 612, alerts: 1, wo: 7, tenants: 42, leaseExpDays: 14 },
    floorAlerts: [{ floor: 24, kind: 'hvac' }],
    group: 'artha-graha',
  },
  {
    id: 'eqt', code: 'EQT-09', name: 'Equity Tower', location: 'SCBD Lot 9',
    type: 'OFFICE', floors: 49, builtYear: 2010, grossArea: '128,000', silhouette: 'office_spire',
    base: { occupancy: 88, energy: 6240, water: 188, hvac: 'NOM', co2: 698, alerts: 2, wo: 11, tenants: 58, leaseExpDays: 33 },
    floorAlerts: [{ floor: 38, kind: 'sec' }, { floor: 12, kind: 'fire' }],
  },
  {
    id: 'pp', code: 'PPM-03', name: 'Pacific Place Mall', location: 'SCBD Lot 3–5',
    type: 'RETAIL', floors: 6, builtYear: 2007, grossArea: '155,000', silhouette: 'retail_podium',
    base: { occupancy: 78, energy: 8920, water: 412, hvac: 'NOM', co2: 740, alerts: 0, wo: 14, tenants: 312, leaseExpDays: 7 },
    floorAlerts: [],
    group: 'artha-graha',
  },
  {
    id: 'ppo', code: 'PPO-04', name: 'Pacific Place Office', location: 'SCBD Lot 3–5',
    type: 'OFFICE', floors: 39, builtYear: 2008, grossArea: '85,400', silhouette: 'office_curve',
    base: { occupancy: 95, energy: 5104, water: 165, hvac: 'NOM', co2: 645, alerts: 1, wo: 6, tenants: 31, leaseExpDays: 22 },
    floorAlerts: [{ floor: 30, kind: 'elev' }],
    group: 'artha-graha',
  },
  {
    id: 'rcj', code: 'RCJ-05', name: 'The Ritz-Carlton', location: 'Pacific Place',
    type: 'HOTEL', floors: 25, builtYear: 2008, grossArea: '42,800', silhouette: 'hotel_tower',
    base: { occupancy: 84, energy: 3620, water: 528, hvac: 'NOM', co2: 580, alerts: 0, wo: 9, tenants: 1, leaseExpDays: 0 },
    floorAlerts: [],
    group: 'artha-graha',
  },
  {
    id: 'trt', code: 'TRT-28', name: 'Treasury Tower', location: 'SCBD Lot 28',
    type: 'OFFICE', floors: 56, builtYear: 2018, grossArea: '156,000', silhouette: 'office_glass',
    base: { occupancy: 90, energy: 7280, water: 215, hvac: 'NOM', co2: 672, alerts: 3, wo: 12, tenants: 64, leaseExpDays: 41 },
    floorAlerts: [{ floor: 44, kind: 'hvac' }, { floor: 18, kind: 'sec' }, { floor: 52, kind: 'fire' }],
  },
  {
    id: 'eng', code: 'ENG-14', name: 'The Energy Tower', location: 'SCBD Lot 11A',
    type: 'OFFICE', floors: 42, builtYear: 2012, grossArea: '98,200', silhouette: 'office_finned',
    base: { occupancy: 86, energy: 5680, water: 178, hvac: 'NOM', co2: 658, alerts: 1, wo: 8, tenants: 39, leaseExpDays: 19 },
    floorAlerts: [{ floor: 28, kind: 'elev' }],
  },
  {
    id: 'jwm', code: 'JWM-MK', name: 'JW Marriott', location: 'Mega Kuningan',
    type: 'HOTEL', floors: 33, builtYear: 2002, grossArea: '58,700', silhouette: 'hotel_round',
    base: { occupancy: 79, energy: 3940, water: 612, hvac: 'NOM', co2: 595, alerts: 0, wo: 5, tenants: 1, leaseExpDays: 0 },
    floorAlerts: [],
  },
];

/** All portfolio buildings linked to Spatial Twin map markers. */
export const SPATIAL_TWIN_BUILDING_IDS = ALL_BUILDINGS.map(b => b.id);

/** @deprecated Use SPATIAL_TWIN_BUILDING_IDS */
export const PACIFIC_PLACE_ASSET_IDS = ['pp', 'ppo'] as const;

/** WGS84 centroids sourced from OpenStreetMap / verified POIs (SCBD cluster ~106.806–106.811). */
export const BUILDING_COORDS: Record<string, BuildingCoords> = {
  agb: { lng: 106.8110714, lat: -6.2246294 },
  eqt: { lng: 106.8084819, lat: -6.2263056 },
  pp:  { lng: 106.8098547, lat: -6.2247655 },
  ppo: { lng: 106.8098275, lat: -6.2237985 },
  rcj: { lng: 106.8099079, lat: -6.2242537 },
  trt: { lng: 106.8062975, lat: -6.2279293 },
  eng: { lng: 106.8065681, lat: -6.2257124 },
  jwm: { lng: 106.8271706, lat: -6.2270735 },
};

export function hasSpatialTwinMap(buildingId: string): boolean {
  return buildingId in BUILDING_COORDS;
}

/** Ground footprints for map click targeting and active-state glow. */
export const BUILDING_FOOTPRINTS: Record<string, BuildingFootprint> = {
  pp:  { widthM: 140, depthM: 110, heightM: 28 },
  ppo: { widthM: 75,  depthM: 75,  heightM: 160 },
  rcj: { widthM: 55,  depthM: 55,  heightM: 100 },
  agb: { widthM: 65,  depthM: 45,  heightM: 140 },
  eqt: { widthM: 58,  depthM: 58,  heightM: 200 },
  trt: { widthM: 62,  depthM: 62,  heightM: 230 },
  eng: { widthM: 52,  depthM: 52,  heightM: 170 },
  jwm: { widthM: 72,  depthM: 72,  heightM: 130 },
};

function metersToDelta(lat: number, widthM: number, depthM: number) {
  const cosLat = Math.cos((lat * Math.PI) / 180);
  return {
    dLng: widthM / 2 / (111_000 * cosLat),
    dLat: depthM / 2 / 111_000,
  };
}

export function buildingFootprintPolygon(buildingId: string): [number, number][] | null {
  const coords = BUILDING_COORDS[buildingId];
  const fp = BUILDING_FOOTPRINTS[buildingId];
  if (!coords || !fp) return null;
  const { dLng, dLat } = metersToDelta(coords.lat, fp.widthM, fp.depthM);
  const { lng, lat } = coords;
  return [
    [lng - dLng, lat - dLat],
    [lng + dLng, lat - dLat],
    [lng + dLng, lat + dLat],
    [lng - dLng, lat + dLat],
    [lng - dLng, lat - dLat],
  ];
}

export function pointInBuildingFootprint(buildingId: string, lng: number, lat: number): boolean {
  const ring = buildingFootprintPolygon(buildingId);
  if (!ring) return false;
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    const intersect = yi > lat !== yj > lat
      && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function resolveBuildingAtCoords(
  lng: number,
  lat: number,
  buildings: ProjectedBuilding[],
): ProjectedBuilding | undefined {
  for (const id of Object.keys(BUILDING_FOOTPRINTS)) {
    if (pointInBuildingFootprint(id, lng, lat)) {
      return buildings.find(b => b.id === id);
    }
  }
  const ranked = buildings
    .map(b => {
      const c = BUILDING_COORDS[b.id];
      if (!c) return null;
      const d = Math.hypot((c.lng - lng) * 111_000, (c.lat - lat) * 111_000);
      return { b, d };
    })
    .filter((x): x is { b: ProjectedBuilding; d: number } => x !== null)
    .sort((a, b) => a.d - b.d);
  const nearest = ranked[0];
  if (!nearest || nearest.d > 120) return undefined;
  return nearest.b;
}

/** Default Spatial Twin viewport — centered on Pacific Place, SCBD. */
export const MAP_DEFAULT_VIEW = {
  center: [106.8092, -6.2251] as [number, number],
  zoom: 16.5,
  pitch: 55,
  bearing: -17,
};

/** Extra markers in and around the Pacific Place complex. */
export const PACIFIC_PLACE_POIS: MapAreaPoi[] = [
  { id: 'pcp', name: 'Pacific Century Place', lng: 106.8084670, lat: -6.2276839, color: '#9B8CFF' },
  { id: 'pp-lobby', name: 'Pacific Place · Main Lobby', lng: 106.8099200, lat: -6.2249500, color: '#FFD166', buildingId: 'pp' },
  { id: 'pp-retail-n', name: 'Pacific Place · Retail North', lng: 106.8099500, lat: -6.2243500, color: '#FFD166', buildingId: 'pp' },
  { id: 'pp-retail-s', name: 'Pacific Place · Retail South', lng: 106.8097500, lat: -6.2251500, color: '#FFD166', buildingId: 'pp' },
  { id: 'pp-plaza', name: 'Pacific Place · Garden Plaza', lng: 106.8095500, lat: -6.2245500, color: '#4ADE80' },
  { id: 'pp-parking', name: 'Pacific Place · P1 Parking', lng: 106.8086500, lat: -6.2253500, color: '#7ABBD0' },
  { id: 'ppo-lobby', name: 'Pacific Place Office · Lobby', lng: 106.8098300, lat: -6.2238000, color: '#FFD166', buildingId: 'ppo' },
  { id: 'rcj-dropoff', name: 'Ritz-Carlton · Porte-cochère', lng: 106.8097500, lat: -6.2245000, color: '#E879F9', buildingId: 'rcj' },
  { id: 'ashta-8', name: 'Ashta District 8', lng: 106.8073500, lat: -6.2241500, color: '#00D4FF' },
  { id: 'scbd-link', name: 'SCBD Pedestrian Link', lng: 106.8093500, lat: -6.2248500, color: '#7ABBD0' },
  { id: 'gandaria-8', name: 'Gandaria 8 Access', lng: 106.8091500, lat: -6.2260500, color: '#7ABBD0' },
];

export function buildingMarkerColor(b: ProjectedBuilding): string {
  const isAG = b.group === 'artha-graha';
  if (b.live.alerts > 2) return '#FF4500';
  if (b.live.alerts > 0) return '#FF8C00';
  return isAG ? '#FFD166' : '#00D4FF';
}

export function buildSpatialMapFeatures(projected: ProjectedBuilding[]) {
  const buildings = projected.map(b => ({
    type: 'Feature' as const,
    geometry: {
      type: 'Point' as const,
      coordinates: [BUILDING_COORDS[b.id]?.lng ?? 106.82, BUILDING_COORDS[b.id]?.lat ?? -6.22],
    },
    properties: {
      id: b.id,
      name: b.name,
      occ: b.live.occ,
      energy: b.live.energy,
      alerts: b.live.alerts,
      group: b.group ?? '',
      color: buildingMarkerColor(b),
      poi: false,
      buildingId: b.id,
    },
  }));

  const pois = PACIFIC_PLACE_POIS.map(p => ({
    type: 'Feature' as const,
    geometry: { type: 'Point' as const, coordinates: [p.lng, p.lat] },
    properties: {
      id: p.id,
      name: p.name,
      occ: 0,
      energy: 0,
      alerts: 0,
      group: 'pacific-place',
      color: p.color,
      poi: true,
      buildingId: p.buildingId ?? '',
    },
  }));

  return [...buildings, ...pois];
}

export type Scenario = 'dawn' | 'day' | 'peak' | 'dusk' | 'night';

export const SCENARIOS: Record<Scenario, { label: string; occMul: number; eMul: number; alertMul: number; baseHour: number }> = {
  dawn:  { label: '06:42 LOCAL · DAWN',    occMul: 0.35, eMul: 0.55, alertMul: 1.0, baseHour: 6 },
  day:   { label: '11:08 LOCAL · DAY OPS', occMul: 1.00, eMul: 1.00, alertMul: 1.0, baseHour: 11 },
  peak:  { label: '14:30 LOCAL · PEAK',    occMul: 1.05, eMul: 1.18, alertMul: 1.2, baseHour: 14 },
  dusk:  { label: '18:55 LOCAL · DUSK',    occMul: 0.62, eMul: 0.78, alertMul: 1.0, baseHour: 19 },
  night: { label: '23:14 LOCAL · NIGHT',   occMul: 0.12, eMul: 0.34, alertMul: 0.7, baseHour: 23 },
};

export function projectBuildings(
  buildings: Building[],
  scenario: Scenario,
  severity: 0 | 1 | 2 | 3
): ProjectedBuilding[] {
  const s = SCENARIOS[scenario] ?? SCENARIOS.day;
  return buildings.map(b => {
    const occ = Math.max(2, Math.min(99, Math.round(b.base.occupancy * s.occMul)));
    const energy = Math.round(b.base.energy * s.eMul);
    const water = Math.round(b.base.water * (0.5 + s.occMul * 0.6));
    const co2 = Math.max(380, Math.round(b.base.co2 * (0.7 + s.occMul * 0.4)));
    const alertMul = ([0.3, 1.0, 1.8, 3.2] as const)[severity] ?? 1.0;
    const alerts = Math.round(b.base.alerts * alertMul * s.alertMul);
    const extraAlerts = severity >= 2
      ? [{ floor: Math.min(b.floors - 2, b.floors - 8), kind: 'hvac' as const }]
      : [];
    return {
      ...b,
      live: { occ, energy, water, co2, alerts, wo: b.base.wo, tenants: b.base.tenants, leaseExpDays: b.base.leaseExpDays },
      floorAlerts: [...b.floorAlerts, ...(severity >= 3 ? extraAlerts : [])],
    };
  });
}

export interface EnergyCurvePoint { h: number; kw: number; }

export function energyCurve(scenario: Scenario): EnergyCurvePoint[] {
  const s = SCENARIOS[scenario] ?? SCENARIOS.day;
  const shape = [0.28,0.26,0.25,0.25,0.27,0.32,0.48,0.74,0.92,1.00,1.04,1.06,1.04,1.08,1.10,1.08,1.04,0.95,0.78,0.62,0.50,0.42,0.36,0.32];
  return shape.map((v, h) => ({ h, kw: Math.round(28400 * v * (0.85 + s.eMul * 0.2)) }));
}

export interface PortfolioKPIs {
  occPct: number;
  grossArea: number;
  energyKW: number;
  energyMWh: string;
  water: number;
  alerts: number;
  wo: number;
  tenants: number;
  expSoon: number;
  esg: number;
}

export function portfolioKPIs(visible: ProjectedBuilding[]): PortfolioKPIs {
  const total = visible.reduce((a, b) => ({
    occ: a.occ + b.live.occ * (parseInt(b.grossArea.replace(/,/g, '')) || 0),
    area: a.area + (parseInt(b.grossArea.replace(/,/g, '')) || 0),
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
    esg: 78,
  };
}

export const AGENT_FEED: AgentFeedItem[] = [
  { t: '14:31:08', agent: 'HVAC_OPTIMIZER',  action: 'Reduced chiller load on TRT-28 floors 30–42',                impact: '−8.2% kW',        sev: 'ok'    },
  { t: '14:28:44', agent: 'INCIDENT_TRIAGE', action: 'Triaged smoke alarm EQT-09 L12 → false positive, IAQ flag',  impact: 'CLEARED',         sev: 'ok'    },
  { t: '14:25:11', agent: 'TENANT_OPS',      action: 'Drafted renewal proposal for PT Astra Mitra (PPO-04 L18)',   impact: 'AWAITING',        sev: 'wait'  },
  { t: '14:22:50', agent: 'OCCUPANCY_PRED',  action: 'Forecast +12% footfall PPM-03 17:00–19:00, staged AHU-3',    impact: 'STAGED',          sev: 'ok'    },
  { t: '14:19:33', agent: 'WORK_ORDER',      action: 'Dispatched WO-2381 — elevator #4 vibration TRT-28',          impact: 'VENDOR ETA 38m',  sev: 'wait'  },
  { t: '14:17:02', agent: 'ESG_REPORTER',    action: 'Compiled Q2 GRESB submission draft for portfolio',           impact: 'READY',           sev: 'ok'    },
  { t: '14:12:48', agent: 'SECURITY_VISION', action: 'Detected tailgating event AGB-01 Gate 3 — escalated',        impact: 'ESCALATED',       sev: 'alert' },
  { t: '14:09:17', agent: 'ENERGY_FORECAST', action: 'Predicted PLN demand spike 16:30 — staged DG-2 standby',     impact: 'STAGED',          sev: 'wait'  },
  { t: '14:05:52', agent: 'VENDOR_SLA',      action: 'Flagged PT Triguna over SLA on WO-2374 (cooling tower)',     impact: 'PENALTY',         sev: 'alert' },
  { t: '14:02:18', agent: 'IAQ_MONITOR',     action: 'CO₂ trending above 800ppm AGB-01 L24 — boosted OAU-2',       impact: '−45ppm',          sev: 'ok'    },
];

export const WORK_ORDERS: WorkOrder[] = [
  { id: 'WO-2381', bld: 'TRT-28', subj: 'Elevator #4 — vibration L30–42',    pri: 'P2', age: '38m', vendor: 'Otis Indonesia',  stat: 'IN_PROGRESS' },
  { id: 'WO-2378', bld: 'AGB-01', subj: 'AHU-2 belt slip — L24',             pri: 'P2', age: '2h',  vendor: 'Trane Asia',      stat: 'DISPATCHED'  },
  { id: 'WO-2374', bld: 'EQT-09', subj: 'Cooling tower 3 — pH drift',        pri: 'P3', age: '6h',  vendor: 'PT Triguna',      stat: 'OVERDUE'     },
  { id: 'WO-2371', bld: 'PPO-04', subj: 'Card reader fault — Gate B2',       pri: 'P3', age: '8h',  vendor: 'HID Mitra',       stat: 'SCHEDULED'   },
  { id: 'WO-2369', bld: 'TRT-28', subj: 'CCTV-118 offline — L52 lobby',      pri: 'P2', age: '11h', vendor: 'Axis Indonesia',  stat: 'IN_PROGRESS' },
  { id: 'WO-2365', bld: 'ENG-14', subj: 'BMS panel comms loss — Sub-2',      pri: 'P1', age: '14h', vendor: 'Siemens BT',      stat: 'OVERDUE'     },
];

function seededRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

export function mockTrend(points: number, base: number, jitter: number, seed = 7): number[] {
  const r = seededRng(seed);
  const out: number[] = [];
  let v = base;
  for (let i = 0; i < points; i++) {
    v = base + (v - base) * 0.6 + (r() - 0.5) * jitter * 2;
    out.push(Math.max(0, Math.round(v * 100) / 100));
  }
  return out;
}

export function mockMultiSeries(seriesCount: number, points: number, base: number, jitter: number, seed = 11): number[][] {
  return Array.from({ length: seriesCount }, (_, i) => mockTrend(points, base * (0.7 + i * 0.18), jitter, seed + i * 31));
}

export function mockHeatmap(rows: number, cols: number, seed = 13): number[][] {
  const r = seededRng(seed);
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Math.round(r() * 100)),
  );
}

export interface DonutSlice { name: string; value: number; }
export function mockDonut(labels: string[], total: number, seed = 19): DonutSlice[] {
  const r = seededRng(seed);
  const weights = labels.map(() => 0.3 + r());
  const sum = weights.reduce((a, b) => a + b, 0);
  return labels.map((name, i) => ({ name, value: Math.round((weights[i] / sum) * total) }));
}

export interface CalendarPoint { date: string; value: number; }
export function mockCalendar(daysBack: number, seed = 23): CalendarPoint[] {
  const r = seededRng(seed);
  const out: CalendarPoint[] = [];
  const now = new Date();
  for (let i = daysBack - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    out.push({ date: d.toISOString().slice(0, 10), value: Math.round(r() * 10) });
  }
  return out;
}

export interface SankeyNode { name: string; }
export interface SankeyLink { source: string; target: string; value: number; }
export function mockSankey(): { nodes: SankeyNode[]; links: SankeyLink[] } {
  return {
    nodes: [
      { name: 'CREATED' }, { name: 'TRIAGED' }, { name: 'DISPATCHED' }, { name: 'IN_PROGRESS' },
      { name: 'BLOCKED' }, { name: 'CLOSED' }, { name: 'OVERDUE' },
    ],
    links: [
      { source: 'CREATED', target: 'TRIAGED', value: 42 },
      { source: 'TRIAGED', target: 'DISPATCHED', value: 28 },
      { source: 'TRIAGED', target: 'BLOCKED', value: 6 },
      { source: 'DISPATCHED', target: 'IN_PROGRESS', value: 24 },
      { source: 'IN_PROGRESS', target: 'CLOSED', value: 18 },
      { source: 'IN_PROGRESS', target: 'OVERDUE', value: 6 },
      { source: 'BLOCKED', target: 'IN_PROGRESS', value: 4 },
      { source: 'OVERDUE', target: 'CLOSED', value: 5 },
    ],
  };
}

export const ALERT_TICKER: AlertTicker[] = [
  { sev: 'alert', code: 'SEC-018', bld: 'AGB-01', msg: 'Tailgating event Gate 3 — 2 unbadged ingress',  t: '14:12' },
  { sev: 'warn',  code: 'HVA-204', bld: 'TRT-28', msg: 'CO₂ exceeding setpoint L44 — 1080 ppm',        t: '14:08' },
  { sev: 'warn',  code: 'WTR-077', bld: 'EQT-09', msg: 'Cooling tower 3 pH drift — 8.9',               t: '13:54' },
  { sev: 'alert', code: 'ELV-031', bld: 'TRT-28', msg: 'Elevator #4 vibration > threshold',             t: '13:42' },
  { sev: 'info',  code: 'ENE-112', bld: 'ENG-14', msg: 'PLN demand forecast +18% by 16:30',             t: '13:30' },
];
