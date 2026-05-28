export interface FloorAlert {
  floor: number;
  kind: 'hvac' | 'sec' | 'fire' | 'elev' | 'water' | 'elec';
}

export interface BuildingBase {
  occupancy: number;
  energy: number;
  water: number;
  hvac: string;
  co2: number;
  alerts: number;
  wo: number;
  tenants: number;
  leaseExpDays: number;
}

export interface Building {
  id: string;
  code: string;
  name: string;
  location: string;
  type: 'OFFICE' | 'RETAIL' | 'HOTEL';
  floors: number;
  builtYear: number;
  grossArea: string;
  silhouette: string;
  base: BuildingBase;
  floorAlerts: FloorAlert[];
  group?: string;
}

export interface BuildingLive {
  occ: number;
  energy: number;
  water: number;
  co2: number;
  alerts: number;
  wo: number;
  tenants: number;
  leaseExpDays: number;
}

export interface ProjectedBuilding extends Building {
  live: BuildingLive;
}

export interface BuildingCoords {
  lng: number;
  lat: number;
}

/** Approximate ground footprint for map hit-testing and active glow. */
export interface BuildingFootprint {
  /** Width in meters (east-west). */
  widthM: number;
  /** Depth in meters (north-south). */
  depthM: number;
  /** Extrusion height in meters for active-state overlay. */
  heightM: number;
}

/** Supplementary map marker around Pacific Place (not a full portfolio building). */
export interface MapAreaPoi {
  id: string;
  name: string;
  lng: number;
  lat: number;
  color: string;
  /** Opens this building in the side panel when clicked. */
  buildingId?: string;
}
