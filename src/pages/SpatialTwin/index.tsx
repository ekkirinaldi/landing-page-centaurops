import { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import {
  ALL_BUILDINGS,
  BUILDING_COORDS,
  BUILDING_FOOTPRINTS,
  MAP_DEFAULT_VIEW,
  buildSpatialMapFeatures,
  buildingFootprintPolygon,
  projectBuildings,
  mockTrend,
  resolveBuildingAtCoords,
} from '@/design-system/data';
import { useApp } from '@/context/AppContext';
import { LayerToggle } from './LayerToggle';
import { BuildingSidePanel } from './BuildingSidePanel';
import { ChartCard } from '@/components/charts/ChartCard';
import { RankedBar } from '@/components/charts/RankedBar';
import { TrendLine } from '@/components/charts/TrendLine';
import { Donut } from '@/components/charts/Donut';
import type { ProjectedBuilding } from '@/types/building';

const AG_BUILDING_IDS = ['agb', 'pp', 'ppo', 'rcj'] as const;
const BUILDINGS_TARGET = { featuresetId: 'buildings', importId: 'basemap' };
const EMPTY_FC: GeoJSON.FeatureCollection = { type: 'FeatureCollection', features: [] };

interface BuildingFeatureRef {
  source: string;
  sourceLayer?: string;
  id: string | number;
}

function featureRefFromHit(hit: mapboxgl.MapboxGeoJSONFeature | undefined): BuildingFeatureRef | undefined {
  if (!hit?.source || hit.id == null) return undefined;
  return { source: hit.source, sourceLayer: hit.sourceLayer, id: hit.id };
}

function activeFootprintFeature(buildingId: string): GeoJSON.Feature | null {
  const ring = buildingFootprintPolygon(buildingId);
  const fp = BUILDING_FOOTPRINTS[buildingId];
  if (!ring || !fp) return null;
  return {
    type: 'Feature',
    geometry: { type: 'Polygon', coordinates: [ring] },
    properties: { buildingId, height: fp.heightM },
  };
}

function resolveBuildingFromProps(
  props: Record<string, unknown>,
  buildings: ProjectedBuilding[],
): ProjectedBuilding | undefined {
  const targetId = String(props.buildingId || props.id || '');
  if (!targetId) return undefined;
  return buildings.find(b => b.id === targetId);
}

export default function SpatialTwin() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const initializedRef = useRef(false);
  const buildingFeatureMapRef = useRef<Map<string, BuildingFeatureRef>>(new Map());
  const selectedFeatureRef = useRef<BuildingFeatureRef | null>(null);
  const pulseFrameRef = useRef<number | null>(null);
  const pendingSelectRef = useRef<string | null>(null);
  const [searchParams] = useSearchParams();
  const { scenario, severity } = useApp();
  const [selectedBuilding, setSelectedBuilding] = useState<ProjectedBuilding | null>(null);
  const [tooltipStyle, setTooltipStyle] = useState<{ left: number; top: number; visible: boolean }>({ left: 0, top: 0, visible: false });
  const [tooltipData, setTooltipData] = useState<{ name: string; occ: number; energy: number; alerts: number } | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const getProjected = useCallback(() => projectBuildings(ALL_BUILDINGS, scenario, severity), [scenario, severity]);
  const projected = useMemo(() => getProjected(), [getProjected]);
  const getProjectedRef = useRef(getProjected);
  getProjectedRef.current = getProjected;

  const clearActiveVisuals = useCallback((map: mapboxgl.Map) => {
    if (pulseFrameRef.current != null) {
      cancelAnimationFrame(pulseFrameRef.current);
      pulseFrameRef.current = null;
    }
    const activeSource = map.getSource('agn-active-building') as mapboxgl.GeoJSONSource | undefined;
    activeSource?.setData(EMPTY_FC);
    const pulseSource = map.getSource('agn-active-pulse') as mapboxgl.GeoJSONSource | undefined;
    pulseSource?.setData(EMPTY_FC);
  }, []);

  const applyActiveVisuals = useCallback((map: mapboxgl.Map, building: ProjectedBuilding) => {
    clearActiveVisuals(map);

    const footprint = activeFootprintFeature(building.id);
    const coords = BUILDING_COORDS[building.id];
    const activeSource = map.getSource('agn-active-building') as mapboxgl.GeoJSONSource | undefined;
    const pulseSource = map.getSource('agn-active-pulse') as mapboxgl.GeoJSONSource | undefined;

    if (footprint && activeSource) {
      activeSource.setData({ type: 'FeatureCollection', features: [footprint] });
    }
    if (coords && pulseSource) {
      pulseSource.setData({
        type: 'FeatureCollection',
        features: [{
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [coords.lng, coords.lat] },
          properties: { buildingId: building.id },
        }],
      });
    }

    const start = performance.now();
    const animatePulse = (now: number) => {
      if (!map.getLayer('agn-active-pulse')) return;
      const t = (now - start) / 1000;
      const base = building.id === 'pp' ? 28 : 22;
      const radius = base + Math.sin(t * 2.4) * 6;
      const opacity = 0.22 + Math.sin(t * 2.4) * 0.1;
      map.setPaintProperty('agn-active-pulse', 'circle-radius', radius);
      map.setPaintProperty('agn-active-pulse', 'circle-opacity', opacity);
      pulseFrameRef.current = requestAnimationFrame(animatePulse);
    };
    pulseFrameRef.current = requestAnimationFrame(animatePulse);
  }, [clearActiveVisuals]);

  const selectBuildingOnMap = useCallback((
    map: mapboxgl.Map,
    building: ProjectedBuilding,
    hit?: BuildingFeatureRef,
  ) => {
    const prev = selectedFeatureRef.current;
    if (prev) {
      map.removeFeatureState(
        { source: prev.source, sourceLayer: prev.sourceLayer, id: prev.id },
        'select',
      );
      const prevBuildingId = [...buildingFeatureMapRef.current.entries()]
        .find(([, ref]) => ref.source === prev.source && ref.id === prev.id)?.[0];
      if (prevBuildingId && (AG_BUILDING_IDS as readonly string[]).includes(prevBuildingId)) {
        map.setFeatureState(
          { source: prev.source, sourceLayer: prev.sourceLayer, id: prev.id },
          { highlight: true },
        );
      }
    }

    const mapped = buildingFeatureMapRef.current.get(building.id);
    const featureRef = hit ?? mapped;
    if (featureRef) {
      if ((AG_BUILDING_IDS as readonly string[]).includes(building.id)) {
        map.removeFeatureState(
          { source: featureRef.source, sourceLayer: featureRef.sourceLayer, id: featureRef.id },
          'highlight',
        );
      }
      map.setFeatureState(
        { source: featureRef.source, sourceLayer: featureRef.sourceLayer, id: featureRef.id },
        { select: true },
      );
      selectedFeatureRef.current = featureRef;
    } else {
      selectedFeatureRef.current = null;
    }

    applyActiveVisuals(map, building);

    const coords = BUILDING_COORDS[building.id];
    if (coords) {
      const zoom = building.id === 'jwm' ? 16.8 : building.id === 'pp' || building.id === 'ppo' ? 17.4 : 17.2;
      map.flyTo({ center: [coords.lng, coords.lat], zoom, pitch: 68, bearing: -12, duration: 1400 });
    }
    setSelectedBuilding(building);
    setShowAnalytics(false);
    setTooltipStyle(s => ({ ...s, visible: false }));
  }, [applyActiveVisuals]);

  const selectBuildingRef = useRef(selectBuildingOnMap);
  selectBuildingRef.current = selectBuildingOnMap;

  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;
    pendingSelectRef.current = searchParams.get('building');

    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string;
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/standard',
      center: MAP_DEFAULT_VIEW.center,
      zoom: MAP_DEFAULT_VIEW.zoom,
      pitch: MAP_DEFAULT_VIEW.pitch,
      bearing: MAP_DEFAULT_VIEW.bearing,
      antialias: true,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-left');

    map.on('style.load', () => {
      map.setConfigProperty('basemap', 'lightPreset', 'night');
      map.setConfigProperty('basemap', 'colorBuildingHighlight', '#FFD166');
      map.setConfigProperty('basemap', 'colorBuildingSelect', '#5CE1FF');

      const resolvePortfolioFeatures = () => {
        buildingFeatureMapRef.current.clear();
        ALL_BUILDINGS.forEach(({ id }) => {
          const c = BUILDING_COORDS[id];
          if (!c) return;
          const point = map.project([c.lng, c.lat]);
          const hits = map.queryRenderedFeatures(point, { target: BUILDINGS_TARGET });
          const hit = hits[0];
          const ref = featureRefFromHit(hit);
          if (!ref) return;
          buildingFeatureMapRef.current.set(id, ref);
          if ((AG_BUILDING_IDS as readonly string[]).includes(id)) {
            map.setFeatureState(
              { source: ref.source, sourceLayer: ref.sourceLayer, id: ref.id },
              { highlight: true },
            );
          }
        });
      };

      map.once('idle', () => {
        resolvePortfolioFeatures();
        const pendingId = pendingSelectRef.current;
        if (pendingId) {
          const building = getProjectedRef.current().find(b => b.id === pendingId);
          if (building) selectBuildingRef.current(map, building);
          pendingSelectRef.current = null;
        }
      });

      const projected = getProjected();
      const features = buildSpatialMapFeatures(projected);

      map.addSource('agn-buildings', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features },
      });

      map.addSource('agn-active-building', {
        type: 'geojson',
        data: EMPTY_FC,
      });

      map.addSource('agn-active-pulse', {
        type: 'geojson',
        data: EMPTY_FC,
      });

      map.addLayer({
        id: 'agn-active-footprint',
        type: 'fill-extrusion',
        source: 'agn-active-building',
        paint: {
          'fill-extrusion-color': '#00D4FF',
          'fill-extrusion-opacity': 0.42,
          'fill-extrusion-height': ['get', 'height'],
          'fill-extrusion-base': 0,
        },
      });

      map.addLayer({
        id: 'agn-active-pulse',
        type: 'circle',
        source: 'agn-active-pulse',
        paint: {
          'circle-radius': 24,
          'circle-color': '#00D4FF',
          'circle-opacity': 0.25,
          'circle-stroke-width': 2,
          'circle-stroke-color': '#5CE1FF',
          'circle-stroke-opacity': 0.65,
        },
      });

      map.addLayer({
        id: 'agn-circles',
        type: 'circle',
        source: 'agn-buildings',
        paint: {
          'circle-radius': [
            'interpolate', ['linear'], ['zoom'],
            13, ['case', ['==', ['get', 'poi'], true], 4, 6],
            17, ['case', ['==', ['get', 'poi'], true], 9, 14],
          ],
          'circle-color': ['get', 'color'],
          'circle-opacity': 0.85,
          'circle-stroke-width': 2,
          'circle-stroke-color': ['get', 'color'],
          'circle-stroke-opacity': 0.3,
        },
      });

      map.addLayer({
        id: 'agn-labels',
        type: 'symbol',
        source: 'agn-buildings',
        filter: ['!', ['get', 'poi']],
        layout: {
          'text-field': ['get', 'name'],
          'text-font': ['DIN Pro Medium', 'Arial Unicode MS Bold'],
          'text-size': 11,
          'text-offset': [0, 1.5],
          'text-anchor': 'top',
        },
        paint: {
          'text-color': '#7ABBD0',
          'text-halo-color': '#020810',
          'text-halo-width': 2,
        },
      });

      const bindLayerClick = (layerId: string) => {
        map.on('click', layerId, (e) => {
          if (!e.features?.[0]) return;
          const props = e.features[0].properties as Record<string, unknown>;
          const building = resolveBuildingFromProps(props, getProjectedRef.current());
          if (!building) return;
          selectBuildingRef.current(map, building);
        });
      };

      // Hover tooltip — portfolio buildings and linked POIs
      map.on('mousemove', 'agn-circles', (e) => {
        map.getCanvas().style.cursor = 'pointer';
        if (e.features?.[0]) {
          const props = e.features[0].properties as { name: string; occ: number; energy: number; alerts: number; poi?: boolean; buildingId?: string };
          const linked = props.poi && props.buildingId
            ? getProjectedRef.current().find(b => b.id === props.buildingId)
            : undefined;
          const pt = e.point;
          setTooltipStyle({ left: pt.x + 12, top: pt.y - 12, visible: true });
          setTooltipData({
            name: linked?.name ?? props.name,
            occ: linked?.live.occ ?? props.occ,
            energy: linked?.live.energy ?? props.energy,
            alerts: linked?.live.alerts ?? props.alerts,
          });
        }
      });

      map.on('mouseleave', 'agn-circles', () => {
        map.getCanvas().style.cursor = '';
        setTooltipStyle(s => ({ ...s, visible: false }));
      });

      map.on('mouseenter', 'agn-labels', () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'agn-labels', () => {
        map.getCanvas().style.cursor = '';
      });

      bindLayerClick('agn-circles');
      bindLayerClick('agn-labels');

      // Click basemap 3D building or map near a portfolio building
      map.on('click', (e) => {
        const layerHits = map.queryRenderedFeatures(e.point, { layers: ['agn-circles', 'agn-labels'] });
        if (layerHits.length > 0) return;

        const { lng, lat } = e.lngLat;
        const building = resolveBuildingAtCoords(lng, lat, getProjectedRef.current());
        if (!building) return;

        const buildingHits = map.queryRenderedFeatures(e.point, { target: BUILDINGS_TARGET });
        selectBuildingRef.current(map, building, featureRefFromHit(buildingHits[0]));
      });

      map.on('mouseenter', BUILDINGS_TARGET as unknown as string, () => {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', BUILDINGS_TARGET as unknown as string, () => {
        map.getCanvas().style.cursor = '';
      });
    });

    return () => {
      if (pulseFrameRef.current != null) cancelAnimationFrame(pulseFrameRef.current);
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        initializedRef.current = false;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div ref={containerRef} className="centaurops-map" style={{ width: '100%', height: '100%' }} />

      <LayerToggle shiftLeft={Boolean(selectedBuilding)} />

      {/* Tooltip */}
      {tooltipStyle.visible && tooltipData && (
        <div style={{
          position: 'absolute',
          left: tooltipStyle.left,
          top: tooltipStyle.top,
          background: 'rgba(5,13,26,0.95)',
          border: '1px solid var(--co-border-default)',
          borderRadius: 'var(--radius-md)',
          padding: '8px 10px',
          pointerEvents: 'none',
          zIndex: 10,
          minWidth: 160,
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--co-text-primary)', marginBottom: 4 }}>{tooltipData.name}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>OCC: <span style={{ color: 'var(--co-cyan-400)' }}>{tooltipData.occ}%</span></span>
            <span>ENERGY: <span style={{ color: 'var(--co-cyan-400)' }}>{(tooltipData.energy / 1000).toFixed(1)} MW</span></span>
            <span>ALARMS: <span style={{ color: tooltipData.alerts > 0 ? 'var(--co-amber)' : 'var(--co-green)' }}>{tooltipData.alerts}</span></span>
          </div>
        </div>
      )}

      {/* Side panel */}
      {selectedBuilding && (
        <BuildingSidePanel
          building={selectedBuilding}
          onClose={() => {
            const prev = selectedFeatureRef.current;
            if (prev && mapRef.current) {
              mapRef.current.removeFeatureState(
                { source: prev.source, sourceLayer: prev.sourceLayer, id: prev.id },
                'select',
              );
              const prevBuildingId = [...buildingFeatureMapRef.current.entries()]
                .find(([, ref]) => ref.source === prev.source && ref.id === prev.id)?.[0];
              if (prevBuildingId && (AG_BUILDING_IDS as readonly string[]).includes(prevBuildingId)) {
                mapRef.current.setFeatureState(
                  { source: prev.source, sourceLayer: prev.sourceLayer, id: prev.id },
                  { highlight: true },
                );
              }
            }
            if (mapRef.current) clearActiveVisuals(mapRef.current);
            selectedFeatureRef.current = null;
            setSelectedBuilding(null);
          }}
        />
      )}

      {/* Analytics toggle */}
      <button
        onClick={() => setShowAnalytics(s => !s)}
        style={{
          position: 'absolute', bottom: 12, right: 12, zIndex: 20,
          background: showAnalytics ? 'rgba(0,212,255,0.15)' : 'rgba(5,13,26,0.85)',
          border: `1px solid ${showAnalytics ? 'var(--co-border-active)' : 'var(--co-border-subtle)'}`,
          borderRadius: 'var(--radius-sm)',
          color: showAnalytics ? 'var(--co-cyan-400)' : 'var(--co-text-muted)',
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--text-xs)',
          letterSpacing: 'var(--tracking-wide)',
          padding: '5px 12px',
          cursor: 'pointer',
        }}
      >
        {showAnalytics ? 'HIDE ANALYTICS' : 'ANALYTICS'}
      </button>

      {/* Analytics side rail */}
      {showAnalytics && (
        <div style={{
          position: 'absolute', top: 8, right: 8, bottom: 48, width: 300, zIndex: 15,
          display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto',
        }}>
          <ChartCard title="ENERGY DENSITY" code="kWh/m² · ZONE">
            <RankedBar
              items={projected.slice(0, 6).map((b, i) => ({
                label: b.code,
                value: 110 + ((i * 23) % 60),
                color: '#00D4FF',
              }))}
              unit=" kWh"
              height={160}
            />
          </ChartCard>
          <ChartCard title="ALERT TREND" code="24H · ZONE">
            <TrendLine
              series={[{ name: 'Alerts', data: mockTrend(24, 4, 3, 261), color: '#FF8C00' }]}
              labels={Array.from({ length: 24 }, (_, h) => `${h}h`)}
              height={160}
              showLegend={false}
            />
          </ChartCard>
          <ChartCard title="FLOOR TYPES" code="PORTFOLIO">
            <Donut
              data={[
                { name: 'OFFICE', value: 62 },
                { name: 'RETAIL', value: 14 },
                { name: 'AMENITY', value: 10 },
                { name: 'PLANT', value: 9 },
                { name: 'PARKING', value: 5 },
              ]}
              centerLabel="FLOORS"
              centerValue="—"
              height={180}
            />
          </ChartCard>
        </div>
      )}

      {/* Legend — overlays Mapbox logo corner; includes required attribution */}
      <div style={{
        position: 'absolute', bottom: 8, left: 8, zIndex: 11,
        background: 'rgba(5,13,26,0.96)',
        border: '1px solid var(--co-border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '8px 10px',
        display: 'flex', flexDirection: 'column', gap: 4,
        minWidth: 168,
        boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
      }}>
        {[
          { color: '#00D4FF', label: 'HEALTHY' },
          { color: '#FFD166', label: 'ARTHA GRAHA OWNED' },
          { color: '#5CE1FF', label: 'SELECTED / ACTIVE' },
          { color: '#FF8C00', label: 'WARNING' },
          { color: '#FF4500', label: 'CRITICAL' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wide)' }}>{label}</span>
          </div>
        ))}
        <div style={{
          marginTop: 4,
          paddingTop: 6,
          borderTop: '1px solid var(--co-border-subtle)',
          fontFamily: 'var(--font-mono)',
          fontSize: 8,
          color: 'var(--co-text-muted)',
          letterSpacing: 'var(--tracking-wide)',
        }}>
          <a href="https://www.mapbox.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>© Mapbox</a>
          {' · '}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>© OpenStreetMap</a>
        </div>
      </div>
    </div>
  );
}
