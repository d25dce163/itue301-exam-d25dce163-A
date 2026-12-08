import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import BookParcelPage from '../pages/BookParcelPage.jsx';
import MyParcelsPage from '../pages/MyParcelsPage.jsx';
import TrackParcelPage from '../pages/TrackParcelPage.jsx';
import AgentPanel from '../pages/AgentPanel.jsx'; // static import for now; made lazy in Task 2

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
      <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
      <Route path="/track" element={<TrackParcelPage />} />
      <Route path="/track/:trackingId" element={<TrackParcelPage />} />
      <Route path="/agent" element={<ProtectedRoute roles={['agent', 'admin']}><AgentPanel /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
