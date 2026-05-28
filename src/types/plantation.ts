export type Commodity = 'PALM' | 'SUGAR' | 'TEA' | 'LIVESTOCK' | 'HQ';

export interface PlantationBase {
  hectares: number;
  yieldTph: number;
  workers: number;
  alerts: number;
  wo: number;
  esgScore: number;
  cpoOutputTpd?: number;
}

export interface PlantationLive {
  yield: number;
  throughput: number;
  alerts: number;
  workers: number;
}

export interface Plantation {
  id: string;
  code: string;
  name: string;
  shortName: string;
  location: string;
  province: string;
  commodity: Commodity;
  hasMill: boolean;
  millCapacityTph?: number;
  hectares: number;
  parent: string;
  group: 'artha-graha-agribisnis';
  base: PlantationBase;
}

export interface ProjectedPlantation extends Plantation {
  live: PlantationLive;
}

export interface PlantationCoords {
  lng: number;
  lat: number;
}
