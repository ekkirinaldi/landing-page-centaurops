import { useState, useEffect, useMemo } from 'react';
import {
  ALL_PLANTATIONS,
  agribisnisKPIs,
  projectPlantations,
} from '@/design-system/agriculture';
import type { ProjectedPlantation } from '@/types/plantation';
import { useApp } from '@/context/AppContext';

function applyNoise(plantations: ProjectedPlantation[]): ProjectedPlantation[] {
  return plantations.map(p => ({
    ...p,
    live: {
      ...p.live,
      throughput: Math.round(p.live.throughput * (0.98 + Math.random() * 0.04)),
      yield: Math.round(p.live.yield * (0.98 + Math.random() * 0.04) * 10) / 10,
    },
  }));
}

export function usePlantationData() {
  const { scenario, severity } = useApp();

  const [data, setData] = useState<ProjectedPlantation[]>(
    () => projectPlantations(ALL_PLANTATIONS, scenario, severity),
  );

  useEffect(() => {
    setData(projectPlantations(ALL_PLANTATIONS, scenario, severity));
  }, [scenario, severity]);

  useEffect(() => {
    const id = setInterval(() => setData(prev => applyNoise(prev)), 5000);
    return () => clearInterval(id);
  }, []);

  const kpis = useMemo(() => agribisnisKPIs(data), [data]);

  return { plantations: data, kpis };
}
