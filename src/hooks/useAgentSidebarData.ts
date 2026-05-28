import { useState, useEffect, useRef } from 'react';
import type { AgentFeedItem } from '@/types/alert';
import { driftNumericText } from '@/utils/numericText';

const TICK_MS = 5000;

export interface AgentSidebarStats {
  deployed: number;
  actionsPerHr: number;
  resolutions: number;
  latency: number;
}

const INITIAL_STATS: AgentSidebarStats = {
  deployed: 7,
  actionsPerHr: 142,
  resolutions: 94,
  latency: 1.8,
};

function driftStats(prev: AgentSidebarStats): AgentSidebarStats {
  return {
    deployed: Math.max(5, Math.min(9, prev.deployed + (Math.random() > 0.75 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
    actionsPerHr: Math.max(118, Math.min(168, prev.actionsPerHr + Math.round((Math.random() - 0.5) * 10))),
    resolutions: Math.max(88, Math.min(99, prev.resolutions + Math.round((Math.random() - 0.5) * 2))),
    latency: Math.max(1.2, Math.min(2.6, Math.round((prev.latency + (Math.random() - 0.5) * 0.25) * 10) / 10)),
  };
}

function driftFeedItem(item: AgentFeedItem): AgentFeedItem {
  return {
    ...item,
    action: driftNumericText(item.action, 0.8),
    impact: driftNumericText(item.impact, 1.2),
  };
}

export function useAgentSidebarData(initialFeed: AgentFeedItem[]) {
  const [stats, setStats] = useState<AgentSidebarStats>(INITIAL_STATS);
  const [feed, setFeed] = useState(initialFeed);
  const feedRef = useRef(initialFeed);

  useEffect(() => {
    feedRef.current = initialFeed;
    setFeed(initialFeed);
  }, [initialFeed]);

  useEffect(() => {
    const id = setInterval(() => {
      setStats(prev => driftStats(prev));
      setFeed(prev => prev.map(item => driftFeedItem(item)));
    }, TICK_MS);
    return () => clearInterval(id);
  }, []);

  return { stats, feed };
}
