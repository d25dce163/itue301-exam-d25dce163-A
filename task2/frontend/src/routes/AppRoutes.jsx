import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import BookParcelPage from '../pages/BookParcelPage.jsx';
import MyParcelsPage from '../pages/MyParcelsPage.jsx';
import TrackParcelPage from '../pages/TrackParcelPage.jsx';

// Lazy-loaded: AgentPanel becomes its own chunk, downloaded only when /agent is opened.
const AgentPanel = lazy(() => import('../pages/AgentPanel.jsx'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
      <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
      <Route path="/track" element={<TrackParcelPage />} />
      <Route path="/track/:trackingId" element={<TrackParcelPage />} />
      <Route path="/agent" element={
        <ProtectedRoute roles={['agent', 'admin']}>
          <Suspense fallback={<div className="container page loader"><i className="spin" />Loading agent tools…</div>}>
            <AgentPanel />
          </Suspense>
        </ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
