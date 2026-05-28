import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { Scenario } from '@/design-system/data';

const AGENT_SIDEBAR_STORAGE_KEY = 'centaurops.agentSidebarOpen';

function readAgentSidebarOpen(): boolean {
  try {
    const v = localStorage.getItem(AGENT_SIDEBAR_STORAGE_KEY);
    if (v === 'true') return true;
    if (v === 'false') return false;
  } catch {
    /* ignore storage errors */
  }
  return true;
}

function writeAgentSidebarOpen(open: boolean): void {
  try {
    localStorage.setItem(AGENT_SIDEBAR_STORAGE_KEY, String(open));
  } catch {
    /* ignore storage errors */
  }
}

interface AppState {
  scenario: Scenario;
  severity: 0 | 1 | 2 | 3;
  selectedBuildingId: string | null;
  agentSidebarOpen: boolean;
}

interface AppContextValue extends AppState {
  setScenario: (s: Scenario) => void;
  setSeverity: (v: 0 | 1 | 2 | 3) => void;
  setSelectedBuildingId: (id: string | null) => void;
  setAgentSidebarOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenario] = useState<Scenario>('day');
  const [severity, setSeverity] = useState<0 | 1 | 2 | 3>(1);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null);
  const [agentSidebarOpen, setAgentSidebarOpenState] = useState(readAgentSidebarOpen);

  const setAgentSidebarOpen = useCallback((open: boolean) => {
    setAgentSidebarOpenState(open);
    writeAgentSidebarOpen(open);
  }, []);

  return (
    <AppContext.Provider value={{
      scenario, severity, selectedBuildingId, agentSidebarOpen,
      setScenario, setSeverity, setSelectedBuildingId, setAgentSidebarOpen,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
