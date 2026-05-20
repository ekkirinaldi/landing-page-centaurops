import { useState, useEffect } from 'react';
import { ALL_BUILDINGS, projectBuildings } from '@/design-system/data';
import type { ProjectedBuilding, Building } from '@/types/building';
import type { Scenario } from '@/design-system/data';

function applyNoise(buildings: ProjectedBuilding[]): ProjectedBuilding[] {
  return buildings.map(b => ({
    ...b,
    live: {
      ...b.live,
      energy: Math.round(b.live.energy * (0.98 + Math.random() * 0.04)),
      occ: Math.max(2, Math.min(99, b.live.occ + Math.round((Math.random() - 0.5) * 2))),
      co2: Math.max(380, b.live.co2 + Math.round((Math.random() - 0.5) * 10)),
    },
  }));
}

interface TickUpdate {
  building_id: string;
  energy: number;
  occ: number;
  co2: number;
}

export function useLiveTick(
  scenario: Scenario,
  severity: 0 | 1 | 2 | 3,
  buildings: Building[] = ALL_BUILDINGS,
  options?: { useSSE?: boolean; initialData?: ProjectedBuilding[] }
): ProjectedBuilding[] {
  const useSSE = options?.useSSE ?? false;
  const initialData = options?.initialData;

  const [data, setData] = useState<ProjectedBuilding[]>(
    () => initialData ?? projectBuildings(buildings, scenario, severity)
  );

  // Sync when scenario/severity changes (only in mock mode — API data handles its own projection)
  useEffect(() => {
    if (!initialData) {
      setData(projectBuildings(buildings, scenario, severity));
    }
  }, [scenario, severity, buildings, initialData]);

  // Sync initialData when it arrives from API
  useEffect(() => {
    if (initialData) setData(initialData);
  }, [initialData]);

  useEffect(() => {
    if (useSSE) {
      const es = new EventSource('/api/live/stream', { withCredentials: true });
      es.onmessage = (event: MessageEvent<string>) => {
        const updates: TickUpdate[] = JSON.parse(event.data) as TickUpdate[];
        setData(prev =>
          prev.map(b => {
            const u = updates.find(u => u.building_id === b.id);
            if (!u) return b;
            return { ...b, live: { ...b.live, energy: u.energy, occ: u.occ, co2: u.co2 } };
          })
        );
      };
      es.onerror = () => {
        es.close();
        // Fall back to interval noise on SSE failure
        const id = setInterval(() => setData(prev => applyNoise(prev)), 5000);
        return () => clearInterval(id);
      };
      return () => es.close();
    }

    const id = setInterval(() => setData(prev => applyNoise(prev)), 5000);
    return () => clearInterval(id);
  }, [useSSE]);

  return data;
}
