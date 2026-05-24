import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { ALL_BUILDINGS, MAP_DEFAULT_VIEW, buildSpatialMapFeatures, projectBuildings } from '@/design-system/data';
import { useApp } from '@/context/AppContext';
import { Maximize2 } from 'lucide-react';

export function SpatialPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const initializedRef = useRef(false);
  const navigate = useNavigate();
  const { scenario, severity } = useApp();

  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;

    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string;
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/standard',
      center: MAP_DEFAULT_VIEW.center,
      zoom: 15.25,
      pitch: 45,
      bearing: MAP_DEFAULT_VIEW.bearing,
      interactive: false,
      antialias: true,
    });

    mapRef.current = map;

    map.on('style.load', () => {
      map.setConfigProperty('basemap', 'lightPreset', 'night');

      const projected = projectBuildings(ALL_BUILDINGS, scenario, severity);
      const features = buildSpatialMapFeatures(projected);

      map.addSource('agn-preview', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features },
      });

      map.addLayer({
        id: 'agn-dots',
        type: 'circle',
        source: 'agn-preview',
        paint: {
          'circle-radius': [
            'case',
            ['==', ['get', 'poi'], true],
            4,
            6,
          ],
          'circle-color': ['get', 'color'],
          'circle-opacity': 0.9,
          'circle-stroke-width': 1,
          'circle-stroke-color': 'rgba(0,0,0,0.3)',
        },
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
    <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--co-border-default)' }}>
      <div ref={containerRef} style={{ height: 220, width: '100%' }} />
      <button
        onClick={() => navigate('/overview/spatial-twin')}
        style={{
          position: 'absolute', top: 8, right: 8,
          background: 'rgba(5,13,26,0.85)',
          border: '1px solid var(--co-border-default)',
          borderRadius: 'var(--radius-sm)',
          color: 'var(--co-cyan-400)',
          padding: '4px 8px',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 4,
          fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
          letterSpacing: 'var(--tracking-wide)',
        }}
      >
        <Maximize2 size={10} /> EXPAND
      </button>
      <div style={{
        position: 'absolute', bottom: 6, left: 8,
        fontFamily: 'var(--font-mono)', fontSize: 9,
        color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-wide)',
      }}>
        PACIFIC PLACE // SCBD · {ALL_BUILDINGS.length} PROPERTIES
      </div>
    </div>
  );
}
