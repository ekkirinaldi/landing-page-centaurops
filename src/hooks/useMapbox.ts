import { useRef, useEffect, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import { MAP_DEFAULT_VIEW } from '@/design-system/data';

interface UseMapboxOptions {
  center?: [number, number];
  zoom?: number;
  pitch?: number;
  bearing?: number;
  interactive?: boolean;
  style?: string;
}

export function useMapbox(containerRef: React.RefObject<HTMLDivElement | null>, options: UseMapboxOptions = {}) {
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const initializedRef = useRef(false);

  const {
    center = MAP_DEFAULT_VIEW.center,
    zoom = MAP_DEFAULT_VIEW.zoom,
    pitch = MAP_DEFAULT_VIEW.pitch,
    bearing = MAP_DEFAULT_VIEW.bearing,
    interactive = true,
    style = 'mapbox://styles/mapbox/standard',
  } = options;

  useEffect(() => {
    if (!containerRef.current || initializedRef.current) return;
    initializedRef.current = true;

    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style,
      center,
      zoom,
      pitch,
      bearing,
      antialias: true,
      interactive,
      attributionControl: false,
    });

    mapRef.current = map;

    if (interactive) {
      map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-left');
    }

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        initializedRef.current = false;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const flyTo = useCallback((lng: number, lat: number, zoomLevel = 17) => {
    mapRef.current?.flyTo({ center: [lng, lat], zoom: zoomLevel, pitch: 65, duration: 1200 });
  }, []);

  return { mapRef, flyTo };
}
