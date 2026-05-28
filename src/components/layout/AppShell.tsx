import { Outlet, useLocation } from 'react-router-dom';
import { TopBar } from './TopBar';
import { LeftNav } from './LeftNav';
import { AgentSidebar } from './AgentSidebar';

export function AppShell() {
  const location = useLocation();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <TopBar />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <LeftNav />
        <div style={{ position: 'relative', flex: 1, overflow: 'hidden', display: 'flex' }}>
          <main
            key={location.pathname}
            className="page-in"
            style={{
              flex: 1,
              overflowY: 'auto',
              overflowX: 'hidden',
              background: 'var(--co-bg-base)',
              position: 'relative',
            }}
          >
            <Outlet />
          </main>
          <AgentSidebar />
        </div>
      </div>
    </div>
  );
}
