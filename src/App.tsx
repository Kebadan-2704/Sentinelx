import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import AppLayout from '@/components/layout/AppLayout';

// Lazy-loaded pages for code splitting
const LandingPage = lazy(() => import('@/pages/public/LandingPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const Overview = lazy(() => import('@/pages/app/Overview'));
const LiveMonitoring = lazy(() => import('@/pages/app/LiveMonitoring'));
const Alerts = lazy(() => import('@/pages/app/Alerts'));
const Devices = lazy(() => import('@/pages/app/Devices'));
const Analytics = lazy(() => import('@/pages/app/Analytics'));
const Intelligence = lazy(() => import('@/pages/app/Intelligence'));
const IncidentReplay = lazy(() => import('@/pages/app/IncidentReplay'));
const ThresholdControl = lazy(() => import('@/pages/app/ThresholdControl'));
const Reports = lazy(() => import('@/pages/app/Reports'));
const SettingsPage = lazy(() => import('@/pages/app/Settings'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-accent-cyan/30 border-t-accent-cyan rounded-full animate-spin" />
        <p className="text-xs text-sentinel-400 uppercase tracking-wider">Loading Module...</p>
      </div>
    </div>
  );
}

export default function App() {
  const init = useAuthStore((s) => s.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected App Routes */}
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Overview />} />
            <Route path="monitoring" element={<LiveMonitoring />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="devices" element={<Devices />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="intelligence" element={<Intelligence />} />
            <Route path="replay" element={<IncidentReplay />} />
            <Route path="thresholds" element={<ThresholdControl />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
