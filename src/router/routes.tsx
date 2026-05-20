import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/router/ProtectedRoute';
import CommandCenter from '@/pages/CommandCenter';
import Portfolio from '@/pages/Portfolio';
import BuildingDetail from '@/pages/Portfolio/BuildingDetail';
import Energy from '@/pages/Energy';
import WorkOrders from '@/pages/WorkOrders';
import LandingPage from '@/pages/Landing';
import LoginPage from '@/pages/Login';

const SpatialTwin = lazy(() => import('@/pages/SpatialTwin'));

function MapFallback() {
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
      color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-widest)',
      background: 'var(--co-bg-base)',
    }}>
      SPATIAL TWIN // LOADING MAP ENGINE
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="command-center" element={<CommandCenter />} />
          <Route path="spatial-twin" element={
            <Suspense fallback={<MapFallback />}>
              <SpatialTwin />
            </Suspense>
          } />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="portfolio/:id" element={<BuildingDetail />} />
          <Route path="energy" element={<Energy />} />
          <Route path="work-orders" element={<WorkOrders />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
