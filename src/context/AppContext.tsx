import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Scenario } from '@/design-system/data';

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
  const [agentSidebarOpen, setAgentSidebarOpen] = useState(true);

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
