import { useState, useEffect, useMemo } from 'react';
import {
  energyCurve, portfolioKPIs,
  WORK_ORDERS, AGENT_FEED, ALERT_TICKER,
  ALL_BUILDINGS, projectBuildings,
} from '@/design-system/data';
import type { ProjectedBuilding } from '@/types/building';
import type { WorkOrder } from '@/types/workorder';
import type { AlertTicker, AgentFeedItem } from '@/types/alert';
import { useLiveTick } from './useLiveTick';
import { useApp } from '@/context/AppContext';

export function usePortfolioData() {
  const { scenario, severity } = useApp();

  const [apiBuildings, setApiBuildings] = useState<ProjectedBuilding[] | null>(null);
  const [apiWorkOrders, setApiWorkOrders] = useState<WorkOrder[] | null>(null);
  const [apiAlerts, setApiAlerts] = useState<AlertTicker[] | null>(null);
  const [apiFeed, setApiFeed] = useState<AgentFeedItem[] | null>(null);
  const [apiAvailable, setApiAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const apiFetch = (url: string) =>
      fetch(url, { credentials: 'include' }).then(r => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      });

    Promise.all([
      apiFetch('/api/buildings'),
      apiFetch('/api/work-orders'),
      apiFetch('/api/alerts'),
      apiFetch('/api/agents/feed'),
    ])
      .then(([blds, wos, alts, feed]: [ProjectedBuilding[], WorkOrder[], AlertTicker[], AgentFeedItem[]]) => {
        if (cancelled) return;
        // API returns raw base values — apply scenario projection on top
        const projected = projectBuildings(
          blds.map(b => ({ ...b, base: b.base })) as unknown as Parameters<typeof projectBuildings>[0],
          scenario,
          severity
        );
        setApiBuildings(projected);
        setApiWorkOrders(wos);
        setApiAlerts(alts);
        setApiFeed(feed);
        setApiAvailable(true);
      })
      .catch(() => {
        if (!cancelled) setApiAvailable(false);
      });
    return () => { cancelled = true; };
  }, [scenario, severity]);

  const buildings = useLiveTick(scenario, severity, ALL_BUILDINGS, {
    useSSE: apiAvailable,
    initialData: apiBuildings ?? undefined,
  });

  const kpis  = useMemo(() => portfolioKPIs(buildings), [buildings]);
  const curve = useMemo(() => energyCurve(scenario), [scenario]);

  return {
    buildings,
    kpis,
    curve,
    workOrders:  apiWorkOrders  ?? WORK_ORDERS,
    agentFeed:   apiFeed        ?? AGENT_FEED,
    alertTicker: apiAlerts      ?? ALERT_TICKER,
    apiAvailable,
  };
}
