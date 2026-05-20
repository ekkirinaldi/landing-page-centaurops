import { useRef, useEffect, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import {
  ALL_BUILDINGS,
  BUILDING_COORDS,
  MAP_DEFAULT_VIEW,
  buildSpatialMapFeatures,
  projectBuildings,
} from '@/design-system/data';
import { useApp } from '@/context/AppContext';
import { LayerToggle } from './LayerToggle';
import { BuildingSidePanel } from './BuildingSidePanel';
import type { ProjectedBuilding } from '@/types/building';

export default function SpatialTwin() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const initializedRef = useRef(false);
  const { scenario, severity } = useApp();
  const [selectedBuilding, setSelectedBuilding] = useState<ProjectedBuilding | null>(null);
  const [tooltipStyle, setTooltipStyle] = useState<{ left: number; top: number; visible: boolean }>({ left: 0, top: 0, visible: false });
  const [tooltipData, setTooltipData] = useState<{ name: string; occ: number; energy: number; alerts: number } | null>(null);

  const getProjected = useCallback(() => projectBuildings(ALL_BUILDINGS, scenario, severity), [scenario, severity]);

  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;

    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string;
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/standard',
      center: MAP_DEFAULT_VIEW.center,
      zoom: MAP_DEFAULT_VIEW.zoom,
      pitch: MAP_DEFAULT_VIEW.pitch,
      bearing: MAP_DEFAULT_VIEW.bearing,
      antialias: true,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-left');

    map.on('style.load', () => {
      map.setConfigProperty('basemap', 'lightPreset', 'night');

      const projected = getProjected();
      const features = buildSpatialMapFeatures(projected);

      map.addSource('agn-buildings', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features },
      });

      map.addLayer({
        id: 'agn-circles',
        type: 'circle',
        source: 'agn-buildings',
        paint: {
          'circle-radius': [
            'case',
            ['==', ['get', 'poi'], true],
            ['interpolate', ['linear'], ['zoom'], 13, 4, 17, 9],
            ['interpolate', ['linear'], ['zoom'], 13, 6, 17, 14],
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

      // Hover tooltip
      map.on('mousemove', 'agn-circles', (e) => {
        map.getCanvas().style.cursor = 'pointer';
        if (e.features?.[0]) {
          const props = e.features[0].properties as { name: string; occ: number; energy: number; alerts: number };
          const pt = e.point;
          setTooltipStyle({ left: pt.x + 12, top: pt.y - 12, visible: true });
          setTooltipData(props);
        }
      });

      map.on('mouseleave', 'agn-circles', () => {
        map.getCanvas().style.cursor = '';
        setTooltipStyle(s => ({ ...s, visible: false }));
      });

      // Click → fly-to + side panel
      map.on('click', 'agn-circles', (e) => {
        if (!e.features?.[0]) return;
        const props = e.features[0].properties as { id: string; buildingId?: string };
        const targetId = props.buildingId || props.id;
        const building = projected.find(b => b.id === targetId);
        if (!building) return;
        const coords = BUILDING_COORDS[building.id];
        if (coords) {
          map.flyTo({ center: [coords.lng, coords.lat], zoom: 17, pitch: 65, duration: 1200 });
        }
        setSelectedBuilding(building);
      });
    });

    return () => {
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
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      <LayerToggle />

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
          onClose={() => setSelectedBuilding(null)}
        />
      )}

      {/* Legend */}
      <div style={{
        position: 'absolute', bottom: 32, left: 12,
        background: 'rgba(5,13,26,0.85)',
        border: '1px solid var(--co-border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '6px 10px',
        display: 'flex', flexDirection: 'column', gap: 4,
      }}>
        {[
          { color: '#00D4FF', label: 'HEALTHY' },
          { color: '#FFD166', label: 'ARTHA GRAHA' },
          { color: '#FF8C00', label: 'WARNING' },
          { color: '#FF4500', label: 'CRITICAL' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wide)' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
