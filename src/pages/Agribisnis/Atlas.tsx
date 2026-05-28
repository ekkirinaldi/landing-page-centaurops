import { useRef, useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import {
  ALL_PLANTATIONS,
  AGRIBISNIS_DEFAULT_VIEW,
  COMMODITY_COLOR,
  COMMODITY_LABEL,
  agribisnisFitBounds,
  buildAgribisnisMapFeatures,
  projectPlantations,
  PLANTATION_COORDS,
} from '@/design-system/agriculture';
import { useApp } from '@/context/AppContext';
import type { ProjectedPlantation, Commodity } from '@/types/plantation';
import { PlantationSidePanel } from './PlantationSidePanel';

interface TooltipData {
  name: string;
  commodity: string;
  hectares: number;
  throughput: number;
  alerts: number;
  esg: number;
}

export default function AgribisnisAtlas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const initializedRef = useRef(false);
  const pendingSelectRef = useRef<string | null>(null);

  const [searchParams] = useSearchParams();
  const { scenario, severity } = useApp();
  const [selected, setSelected] = useState<ProjectedPlantation | null>(null);
  const [tooltipStyle, setTooltipStyle] = useState<{ left: number; top: number; visible: boolean }>({
    left: 0, top: 0, visible: false,
  });
  const [tooltipData, setTooltipData] = useState<TooltipData | null>(null);

  const getProjected = useCallback(
    () => projectPlantations(ALL_PLANTATIONS, scenario, severity),
    [scenario, severity],
  );
  const getProjectedRef = useRef(getProjected);
  getProjectedRef.current = getProjected;

  const selectPlantation = useCallback((id: string) => {
    const projected = getProjectedRef.current();
    const found = projected.find(p => p.id === id);
    if (!found) return;
    setSelected(found);
    const c = PLANTATION_COORDS[id];
    if (c && mapRef.current) {
      mapRef.current.flyTo({ center: [c.lng, c.lat], zoom: 9, duration: 1400 });
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;
    pendingSelectRef.current = searchParams.get('site');

    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string;
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: AGRIBISNIS_DEFAULT_VIEW.center,
      zoom: AGRIBISNIS_DEFAULT_VIEW.zoom,
      pitch: AGRIBISNIS_DEFAULT_VIEW.pitch,
      bearing: AGRIBISNIS_DEFAULT_VIEW.bearing,
      antialias: true,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-left');

    const commodityCircleColor: mapboxgl.Expression = [
      'match', ['get', 'commodity'],
      'PALM', COMMODITY_COLOR.PALM,
      'SUGAR', COMMODITY_COLOR.SUGAR,
      'TEA', COMMODITY_COLOR.TEA,
      'LIVESTOCK', COMMODITY_COLOR.LIVESTOCK,
      'HQ', COMMODITY_COLOR.HQ,
      '#94A3B8',
    ];

    map.on('load', () => {
      const features = buildAgribisnisMapFeatures(getProjectedRef.current());

      map.addSource('agn-plantations', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features },
      });

      // Alert ring — outer halo when site has active alerts (does not override commodity fill).
      map.addLayer({
        id: 'agn-plantation-alert-ring',
        type: 'circle',
        source: 'agn-plantations',
        filter: ['>', ['get', 'alerts'], 0],
        paint: {
          'circle-radius': [
            'interpolate', ['linear'], ['zoom'],
            3,  11,
            6,  16,
            10, 24,
          ],
          'circle-color': 'rgba(255,69,0,0.06)',
          'circle-stroke-width': 1.5,
          'circle-stroke-color': [
            'case',
            ['>', ['get', 'alerts'], 2], '#FF4500',
            '#FF8C00',
          ],
          'circle-stroke-opacity': 0.85,
        },
      });

      // Mill ring — drawn beneath the main circle so mill sites get an amber halo.
      map.addLayer({
        id: 'agn-plantation-mill-ring',
        type: 'circle',
        source: 'agn-plantations',
        filter: ['==', ['get', 'hasMill'], true],
        paint: {
          'circle-radius': [
            'interpolate', ['linear'], ['zoom'],
            3,  10,
            6,  15,
            10, 23,
          ],
          'circle-color': 'rgba(255,209,102,0.05)',
          'circle-stroke-width': 1.5,
          'circle-stroke-color': '#FFD166',
          'circle-stroke-opacity': 0.85,
        },
      });

      map.addLayer({
        id: 'agn-plantation-circles',
        type: 'circle',
        source: 'agn-plantations',
        paint: {
          'circle-radius': [
            'interpolate', ['linear'], ['zoom'],
            3,  6,
            6,  9,
            10, 13,
          ],
          'circle-color': commodityCircleColor,
          'circle-opacity': 0.95,
          'circle-stroke-width': 2,
          'circle-stroke-color': '#FFFFFF',
          'circle-stroke-opacity': 0.85,
        },
      });

      map.addLayer({
        id: 'agn-plantation-labels',
        type: 'symbol',
        source: 'agn-plantations',
        minzoom: 5,
        layout: {
          'text-field': ['get', 'name'],
          'text-font': ['DIN Pro Medium', 'Arial Unicode MS Bold'],
          'text-size': 10,
          'text-offset': [0, 1.4],
          'text-anchor': 'top',
          'text-allow-overlap': false,
        },
        paint: {
          'text-color': '#E8F4F8',
          'text-halo-color': '#000000',
          'text-halo-width': 2.5,
        },
      });

      map.on('mousemove', 'agn-plantation-circles', (e) => {
        map.getCanvas().style.cursor = 'pointer';
        const feat = e.features?.[0];
        if (!feat) return;
        const props = feat.properties as {
          name: string; commodityLabel: string; hectares: number;
          throughput: number; alerts: number; esg: number;
        };
        const pt = e.point;
        setTooltipStyle({ left: pt.x + 12, top: pt.y - 12, visible: true });
        setTooltipData({
          name: props.name,
          commodity: props.commodityLabel,
          hectares: props.hectares,
          throughput: props.throughput,
          alerts: props.alerts,
          esg: props.esg,
        });
      });

      map.on('mouseleave', 'agn-plantation-circles', () => {
        map.getCanvas().style.cursor = '';
        setTooltipStyle(s => ({ ...s, visible: false }));
      });

      map.on('click', 'agn-plantation-circles', (e) => {
        const feat = e.features?.[0];
        if (!feat) return;
        const id = String((feat.properties as { id?: string }).id ?? '');
        if (id) selectPlantation(id);
      });

      map.on('click', 'agn-plantation-labels', (e) => {
        const feat = e.features?.[0];
        if (!feat) return;
        const id = String((feat.properties as { id?: string }).id ?? '');
        if (id) selectPlantation(id);
      });

      // Fit to Indonesia bounds once tiles are ready.
      map.once('idle', () => {
        map.fitBounds(agribisnisFitBounds(), {
          padding: { top: 80, right: 360, bottom: 80, left: 80 },
          duration: 1200,
          maxZoom: 6,
        });
        const pendingId = pendingSelectRef.current;
        if (pendingId) {
          selectPlantation(pendingId);
          pendingSelectRef.current = null;
        }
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

  // Refresh marker source when scenario/severity changes.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const source = map.getSource('agn-plantations') as mapboxgl.GeoJSONSource | undefined;
    if (!source) return;
    const features = buildAgribisnisMapFeatures(getProjected());
    source.setData({ type: 'FeatureCollection', features });
  }, [getProjected]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div ref={containerRef} className="centaurops-map" style={{ width: '100%', height: '100%' }} />

      {tooltipStyle.visible && tooltipData && (
        <div style={{
          position: 'absolute',
          left: tooltipStyle.left, top: tooltipStyle.top,
          background: 'rgba(5,13,26,0.95)',
          border: '1px solid var(--co-border-default)',
          borderRadius: 'var(--radius-md)',
          padding: '8px 10px',
          pointerEvents: 'none',
          zIndex: 10,
          minWidth: 180,
        }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 'var(--text-sm)', fontWeight: 600,
            color: 'var(--co-text-primary)', marginBottom: 4,
          }}>
            {tooltipData.name}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)',
            display: 'flex', flexDirection: 'column', gap: 2,
          }}>
            <span>COMMODITY: <span style={{ color: 'var(--co-cyan-400)' }}>{tooltipData.commodity}</span></span>
            <span>AREA: <span style={{ color: 'var(--co-cyan-400)' }}>{tooltipData.hectares > 0 ? `${tooltipData.hectares.toLocaleString()} ha` : '—'}</span></span>
            <span>THROUGHPUT: <span style={{ color: 'var(--co-cyan-400)' }}>{tooltipData.throughput > 0 ? `${tooltipData.throughput} tph` : '—'}</span></span>
            <span>ESG: <span style={{ color: tooltipData.esg >= 75 ? 'var(--co-green)' : 'var(--co-amber)' }}>{tooltipData.esg}</span></span>
            <span>ALERTS: <span style={{ color: tooltipData.alerts > 0 ? 'var(--co-amber)' : 'var(--co-green)' }}>{tooltipData.alerts}</span></span>
          </div>
        </div>
      )}

      {selected && (
        <PlantationSidePanel
          plantation={selected}
          onClose={() => setSelected(null)}
        />
      )}

      {/* Legend */}
      <div style={{
        position: 'absolute', bottom: 8, left: 8, zIndex: 11,
        background: 'rgba(5,13,26,0.96)',
        border: '1px solid var(--co-border-subtle)',
        borderRadius: 'var(--radius-md)',
        padding: '8px 10px',
        display: 'flex', flexDirection: 'column', gap: 4,
        minWidth: 180,
        boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
      }}>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 10, fontWeight: 600,
          color: 'var(--co-text-secondary)', letterSpacing: 'var(--tracking-wide)',
          marginBottom: 2,
        }}>
          COMMODITY
        </div>
        {(Object.keys(COMMODITY_COLOR) as Commodity[]).map(k => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%', background: COMMODITY_COLOR[k],
              ...(k === 'HQ' ? { border: '1px solid rgba(255,255,255,0.35)' } : {}),
            }} />
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)',
              letterSpacing: 'var(--tracking-wide)',
            }}>
              {COMMODITY_LABEL[k].toUpperCase()}
            </span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
          <div style={{
            width: 10, height: 10, borderRadius: '50%',
            border: '1.5px solid #FFD166', background: 'transparent',
          }} />
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--co-text-muted)',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            MILL ON SITE
          </span>
        </div>
        <div style={{
          marginTop: 4, paddingTop: 6,
          borderTop: '1px solid var(--co-border-subtle)',
          fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--co-text-muted)',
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
