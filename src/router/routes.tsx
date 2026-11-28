import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/router/ProtectedRoute';
import { CLUSTERS } from '@/config/nav';
import BuildingDetail from '@/pages/Portfolio/BuildingDetail';
import VideoAnalyticBuilding from '@/pages/Intelligence/VideoAnalyticBuilding';
import LandingPage from '@/pages/Landing';
import LoginPage from '@/pages/Login';

// Public product page; lazy so it stays out of the platform bundle.
const BlackWidowPage = lazy(() => import('@/pages/BlackWidow'));

function PageFallback() {
  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)',
      color: 'var(--co-text-muted)', letterSpacing: 'var(--tracking-widest)',
      background: 'var(--co-bg-base)',
    }}>
      LOADING //
    </div>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/blackwidow"
        element={
          <Suspense fallback={<PageFallback />}>
            <BlackWidowPage />
          </Suspense>
        }
      />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          {CLUSTERS.map(cluster => {
            const Insight = cluster.insight;
            return (
              <Route key={cluster.id} path={cluster.path.slice(1)}>
                <Route
                  index
                  element={
                    <Suspense fallback={<PageFallback />}>
                      <Insight />
                    </Suspense>
                  }
                />
                {cluster.items.map(item => {
                  const Cmp = item.component;
                  return (
                    <Route
                      key={item.path}
                      path={item.slug}
                      element={
                        <Suspense fallback={<PageFallback />}>
                          <Cmp />
                        </Suspense>
                      }
                    />
                  );
                })}
                {cluster.id === 'portfolio' && (
                  <Route path="buildings/:id" element={<BuildingDetail />} />
                )}
                {cluster.id === 'intelligence' && (
                  <Route path="video-analytic/:buildingId" element={<VideoAnalyticBuilding />} />
                )}
              </Route>
            );
          })}

          <Route path="command-center" element={<Navigate to="/overview/command-center" replace />} />
          <Route path="spatial-twin"   element={<Navigate to="/overview/spatial-twin" replace />} />
          <Route path="energy"         element={<Navigate to="/operations/energy" replace />} />
          <Route path="work-orders"    element={<Navigate to="/maintenance/work-orders" replace />} />
          <Route path="portfolio/:id"  element={<LegacyPortfolioDetailRedirect />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function LegacyPortfolioDetailRedirect() {
  const id = window.location.pathname.split('/').pop();
  return <Navigate to={`/portfolio/buildings/${id}`} replace />;
}
