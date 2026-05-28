import type {
  Commodity,
  Plantation,
  PlantationCoords,
  ProjectedPlantation,
} from '../types/plantation';
import type { Scenario } from './data';
import { SCENARIOS } from './data';

/**
 * Artha Graha Agribisnis portfolio — operating arm of PT Pasifik Agro Sentosa.
 * Coordinates are kabupaten/kecamatan centroids per Mapbox spec in agriculture.md;
 * suitable for markers, not concession polygons.
 */
export const ALL_PLANTATIONS: Plantation[] = [
  {
    id: 'pas-hq',
    code: 'PAS-HQ',
    name: 'PT Pasifik Agro Sentosa',
    shortName: 'Pasifik Agro Sentosa HQ',
    location: 'Jakarta, DKI Jakarta',
    province: 'DKI Jakarta',
    commodity: 'HQ',
    hasMill: false,
    hectares: 0,
    parent: 'Artha Graha Network',
    group: 'artha-graha-agribisnis',
    base: { hectares: 0, yieldTph: 0, workers: 142, alerts: 0, wo: 2, esgScore: 88 },
  },
  // ── PALM OIL ──────────────────────────────────────────────────────────────
  {
    id: 'bas',
    code: 'BAS-SU',
    name: 'PT Barumun Agro Sentosa',
    shortName: 'Barumun Agro Sentosa',
    location: 'Padang Lawas Utara, Sumatera Utara',
    province: 'Sumatera Utara',
    commodity: 'PALM',
    hasMill: true,
    millCapacityTph: 60,
    hectares: 14200,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 14200, yieldTph: 52, workers: 1840, alerts: 2, wo: 9, esgScore: 74, cpoOutputTpd: 720 },
  },
  {
    id: 'rmm',
    code: 'RMM-SU',
    name: 'PT Rimba Mujur Mahkota',
    shortName: 'Rimba Mujur Mahkota',
    location: 'Mandailing Natal, Sumatera Utara',
    province: 'Sumatera Utara',
    commodity: 'PALM',
    hasMill: true,
    millCapacityTph: 45,
    hectares: 11800,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 11800, yieldTph: 41, workers: 1520, alerts: 1, wo: 7, esgScore: 78, cpoOutputTpd: 540 },
  },
  {
    id: 'dis',
    code: 'DIS-SU',
    name: 'PT Dinamika Inti Sentosa',
    shortName: 'Dinamika Inti Sentosa',
    location: 'Muara Batang Gadis & Natal, Mandailing Natal',
    province: 'Sumatera Utara',
    commodity: 'PALM',
    hasMill: false,
    hectares: 9600,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 9600, yieldTph: 0, workers: 1180, alerts: 0, wo: 4, esgScore: 81 },
  },
  {
    id: 'mar',
    code: 'MAR-KB',
    name: 'PT Mitra Aneka Rezeki',
    shortName: 'Mitra Aneka Rezeki',
    location: 'Kubu Raya, Kalimantan Barat',
    province: 'Kalimantan Barat',
    commodity: 'PALM',
    hasMill: true,
    millCapacityTph: 75,
    hectares: 16400,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 16400, yieldTph: 68, workers: 2120, alerts: 3, wo: 12, esgScore: 71, cpoOutputTpd: 900 },
  },
  {
    id: 'cus',
    code: 'CUS-KB',
    name: 'PT Cipta Usaha Sejati',
    shortName: 'Cipta Usaha Sejati',
    location: 'Simpang Hilir, Kayong Utara',
    province: 'Kalimantan Barat',
    commodity: 'PALM',
    hasMill: true,
    millCapacityTph: 30,
    hectares: 8700,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 8700, yieldTph: 27, workers: 1080, alerts: 0, wo: 5, esgScore: 79, cpoOutputTpd: 360 },
  },
  {
    id: 'jv',
    code: 'JV-KB',
    name: 'PT Jalin Vaneo',
    shortName: 'Jalin Vaneo',
    location: 'Kayong Utara, Kalimantan Barat',
    province: 'Kalimantan Barat',
    commodity: 'PALM',
    hasMill: true,
    millCapacityTph: 45,
    hectares: 20000,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 20000, yieldTph: 39, workers: 2480, alerts: 1, wo: 8, esgScore: 76, cpoOutputTpd: 540 },
  },
  // ── SUGAR ─────────────────────────────────────────────────────────────────
  {
    id: 'angels',
    code: 'AGP-BT',
    name: 'PT Angels Products',
    shortName: 'Angels Products Refinery',
    location: 'Banten',
    province: 'Banten',
    commodity: 'SUGAR',
    hasMill: true,
    millCapacityTph: 120,
    hectares: 0,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 0, yieldTph: 102, workers: 640, alerts: 1, wo: 6, esgScore: 82 },
  },
  {
    id: 'pir',
    code: 'PIR-KN',
    name: 'PT Pesona Inti Rasa (GulaVit)',
    shortName: 'Pesona Inti Rasa',
    location: 'Kendal, Jawa Tengah',
    province: 'Jawa Tengah',
    commodity: 'SUGAR',
    hasMill: true,
    millCapacityTph: 85,
    hectares: 0,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 0, yieldTph: 72, workers: 520, alerts: 0, wo: 4, esgScore: 80 },
  },
  {
    id: 'sultra-1',
    code: 'SLT-01',
    name: 'Perkebunan Tebu Konawe',
    shortName: 'Konawe Sugarcane Estate',
    location: 'Konawe, Sulawesi Tenggara',
    province: 'Sulawesi Tenggara',
    commodity: 'SUGAR',
    hasMill: true,
    millCapacityTph: 60,
    hectares: 7800,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 7800, yieldTph: 48, workers: 920, alerts: 0, wo: 5, esgScore: 75 },
  },
  {
    id: 'sultra-2',
    code: 'SLT-02',
    name: 'Perkebunan Tebu Kolaka',
    shortName: 'Kolaka Sugarcane Estate',
    location: 'Kolaka, Sulawesi Tenggara',
    province: 'Sulawesi Tenggara',
    commodity: 'SUGAR',
    hasMill: true,
    millCapacityTph: 55,
    hectares: 6500,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 6500, yieldTph: 44, workers: 860, alerts: 2, wo: 6, esgScore: 73 },
  },
  // ── TEA ───────────────────────────────────────────────────────────────────
  {
    id: 'tea-jb',
    code: 'TEA-JB',
    name: 'Perkebunan Teh Jawa Barat',
    shortName: 'West Java Tea Estate',
    location: 'Cianjur Highlands, Jawa Barat',
    province: 'Jawa Barat',
    commodity: 'TEA',
    hasMill: true,
    millCapacityTph: 12,
    hectares: 2100,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 2100, yieldTph: 9, workers: 480, alerts: 0, wo: 3, esgScore: 86 },
  },
  // ── LIVESTOCK ─────────────────────────────────────────────────────────────
  {
    id: 'mpl',
    code: 'MPL-BG',
    name: 'PT Multiagro Pangan Lestari',
    shortName: 'Multiagro Pangan Lestari',
    location: 'Tanjung Sari, Kabupaten Bogor',
    province: 'Jawa Barat',
    commodity: 'LIVESTOCK',
    hasMill: false,
    hectares: 420,
    parent: 'PT Pasifik Agro Sentosa',
    group: 'artha-graha-agribisnis',
    base: { hectares: 420, yieldTph: 0, workers: 260, alerts: 1, wo: 4, esgScore: 84 },
  },
];

/** WGS84 centroids per agriculture.md spec (lat/lng converted to {lng,lat}). */
export const PLANTATION_COORDS: Record<string, PlantationCoords> = {
  'pas-hq':   { lng: 106.8456, lat: -6.2088 },
  bas:        { lng: 99.7800,  lat:  1.6200 },
  rmm:        { lng: 99.0800,  lat:  0.5500 },
  dis:        { lng: 99.1500,  lat:  0.4800 },
  mar:        { lng: 109.5000, lat: -0.1500 },
  cus:        { lng: 110.0500, lat: -1.1000 },
  jv:         { lng: 110.0200, lat: -1.0500 },
  angels:     { lng: 106.1500, lat: -6.1200 },
  pir:        { lng: 110.1900, lat: -6.9200 },
  'sultra-1': { lng: 122.1700, lat: -4.1400 },
  'sultra-2': { lng: 122.3000, lat: -4.3000 },
  'tea-jb':   { lng: 107.5000, lat: -7.2000 },
  mpl:        { lng: 107.0900, lat: -6.5800 },
};

/** Distinct color per commodity for Mapbox circle layer. */
export const COMMODITY_COLOR: Record<Commodity, string> = {
  PALM:      '#4ADE80',
  SUGAR:     '#FFD166',
  TEA:       '#22D3EE',
  LIVESTOCK: '#F472B6',
  HQ:        '#F8FAFC',
};

/** Site hero images for Atlas side panel (Unsplash — see public/agribisnis/README.md). */
export const PLANTATION_IMAGES: Record<string, string> = {
  'pas-hq':   '/agribisnis/pas-hq.jpg',
  bas:        '/agribisnis/bas.jpg',
  rmm:        '/agribisnis/rmm.jpg',
  dis:        '/agribisnis/dis.jpg',
  mar:        '/agribisnis/mar.jpg',
  cus:        '/agribisnis/cus.jpg',
  jv:         '/agribisnis/jv.jpg',
  angels:     '/agribisnis/angels.jpg',
  pir:        '/agribisnis/pir.jpg',
  'sultra-1': '/agribisnis/sultra-1.jpg',
  'sultra-2': '/agribisnis/sultra-2.jpg',
  'tea-jb':   '/agribisnis/tea-jb.jpg',
  mpl:        '/agribisnis/mpl.jpg',
};

export const COMMODITY_LABEL: Record<Commodity, string> = {
  PALM:      'Palm Oil',
  SUGAR:     'Sugar',
  TEA:       'Tea',
  LIVESTOCK: 'Livestock',
  HQ:        'Corporate HQ',
};

/** Indonesia-wide initial viewport — overridden by fitBounds after first load. */
export const AGRIBISNIS_DEFAULT_VIEW = {
  center: [114.0, -2.5] as [number, number],
  zoom: 4.2,
  pitch: 0,
  bearing: 0,
};

export function agribisnisFitBounds(): [[number, number], [number, number]] {
  const coords = Object.values(PLANTATION_COORDS);
  const lngs = coords.map(c => c.lng);
  const lats = coords.map(c => c.lat);
  const sw: [number, number] = [Math.min(...lngs), Math.min(...lats)];
  const ne: [number, number] = [Math.max(...lngs), Math.max(...lats)];
  return [sw, ne];
}

export function hasAgribisnisMap(plantationId: string): boolean {
  return plantationId in PLANTATION_COORDS;
}

export function projectPlantations(
  plantations: Plantation[],
  scenario: Scenario,
  severity: 0 | 1 | 2 | 3,
): ProjectedPlantation[] {
  const s = SCENARIOS[scenario] ?? SCENARIOS.day;
  const alertMul = ([0.3, 1.0, 1.8, 3.2] as const)[severity] ?? 1.0;
  return plantations.map(p => {
    const throughput = Math.round(p.base.yieldTph * (0.8 + s.eMul * 0.25));
    const yieldRate = p.base.hectares > 0
      ? Math.round((p.base.yieldTph * 24 / Math.max(1, p.base.hectares / 1000)) * 10) / 10
      : 0;
    const alerts = Math.max(0, Math.round(p.base.alerts * alertMul * s.alertMul));
    return {
      ...p,
      live: {
        yield: yieldRate,
        throughput,
        alerts,
        workers: p.base.workers,
      },
    };
  });
}

export interface AgribisnisKPIs {
  sites: number;
  totalHa: number;
  mills: number;
  cpoTpd: number;
  avgEsg: number;
  totalThroughput: number;
  totalAlerts: number;
  totalWorkers: number;
}

export function agribisnisKPIs(visible: ProjectedPlantation[]): AgribisnisKPIs {
  const totals = visible.reduce((a, p) => ({
    ha:         a.ha + p.base.hectares,
    mills:      a.mills + (p.hasMill ? 1 : 0),
    cpo:        a.cpo + (p.base.cpoOutputTpd ?? 0),
    esgSum:     a.esgSum + p.base.esgScore,
    throughput: a.throughput + p.live.throughput,
    alerts:     a.alerts + p.live.alerts,
    workers:    a.workers + p.live.workers,
  }), { ha: 0, mills: 0, cpo: 0, esgSum: 0, throughput: 0, alerts: 0, workers: 0 });

  return {
    sites: visible.length,
    totalHa: totals.ha,
    mills: totals.mills,
    cpoTpd: totals.cpo,
    avgEsg: Math.round(totals.esgSum / Math.max(1, visible.length)),
    totalThroughput: totals.throughput,
    totalAlerts: totals.alerts,
    totalWorkers: totals.workers,
  };
}

export function buildAgribisnisMapFeatures(projected: ProjectedPlantation[]) {
  return projected.map(p => {
    const c = PLANTATION_COORDS[p.id];
    return {
      type: 'Feature' as const,
      geometry: {
        type: 'Point' as const,
        coordinates: [c?.lng ?? 118, c?.lat ?? -2.5],
      },
      properties: {
        id: p.id,
        name: p.shortName,
        fullName: p.name,
        commodity: p.commodity,
        commodityLabel: COMMODITY_LABEL[p.commodity],
        hasMill: p.hasMill,
        hectares: p.base.hectares,
        throughput: p.live.throughput,
        alerts: p.live.alerts,
        esg: p.base.esgScore,
      },
    };
  });
}

export interface AgribisnisRankedItem {
  label: string;
  value: number;
  color?: string;
}

function esgTierColor(score: number): string {
  if (score >= 85) return '#4ADE80';
  if (score >= 75) return '#22D3EE';
  return '#FF8C00';
}

export function millsRankedByCapacity(sites: ProjectedPlantation[]): AgribisnisRankedItem[] {
  return sites
    .filter(p => p.hasMill && (p.millCapacityTph ?? 0) > 0)
    .map(p => ({
      label: p.shortName,
      value: p.millCapacityTph ?? 0,
      color: COMMODITY_COLOR[p.commodity],
    }))
    .sort((a, b) => b.value - a.value);
}

export function yieldRankedByEstate(sites: ProjectedPlantation[]): AgribisnisRankedItem[] {
  return sites
    .filter(p => p.base.hectares > 0 && p.live.yield > 0)
    .map(p => ({
      label: p.shortName,
      value: p.live.yield,
      color: COMMODITY_COLOR[p.commodity],
    }))
    .sort((a, b) => b.value - a.value);
}

export function esgRankedBySite(sites: ProjectedPlantation[]): AgribisnisRankedItem[] {
  return sites
    .filter(p => p.commodity !== 'HQ')
    .map(p => ({
      label: p.shortName,
      value: p.base.esgScore,
      color: esgTierColor(p.base.esgScore),
    }))
    .sort((a, b) => b.value - a.value);
}

export function millCapacityByCommodity(sites: ProjectedPlantation[]): Array<{ name: string; value: number }> {
  const totals: Partial<Record<Commodity, number>> = {};
  for (const p of sites) {
    if (!p.hasMill || !(p.millCapacityTph ?? 0)) continue;
    totals[p.commodity] = (totals[p.commodity] ?? 0) + (p.millCapacityTph ?? 0);
  }
  return (['PALM', 'SUGAR', 'TEA'] as Commodity[])
    .filter(c => (totals[c] ?? 0) > 0)
    .map(c => ({ name: COMMODITY_LABEL[c].toUpperCase(), value: totals[c] ?? 0 }));
}

export function harvestMixByCommodity(sites: ProjectedPlantation[]): Array<{ name: string; value: number }> {
  const totals: Partial<Record<Commodity, number>> = {};
  for (const p of sites) {
    if (p.commodity === 'HQ') continue;
    totals[p.commodity] = (totals[p.commodity] ?? 0) + p.live.throughput;
  }
  return (['PALM', 'SUGAR', 'TEA', 'LIVESTOCK'] as Commodity[])
    .filter(c => (totals[c] ?? 0) > 0)
    .map(c => ({ name: COMMODITY_LABEL[c].toUpperCase(), value: totals[c] ?? 0 }));
}
