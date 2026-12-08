import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import ParcelCard from '../components/ParcelCard.jsx';

const STATUSES = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  // 401 means the token is missing or expired: log out and go to "/".
  const handleAuth = (err) => {
    if (err.status === 401) { logout(); navigate('/'); return true; }
    return false;
  };

  useEffect(() => {
    api('/parcels/my', { token })
      .then((r) => setParcels(r.data))
      .catch((err) => { if (!handleAuth(err)) setError('Unable to load your parcels. Please try again.'); })
      .finally(() => setLoading(false)); // reset on success AND failure
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const cancel = async (trackingId) => {
    const parcel = parcels.find((p) => p.trackingId === trackingId);
    try {
      const r = await api(`/parcels/${parcel._id}/cancel`, { method: 'PATCH', token });
      setParcels((list) => list.map((p) => (p._id === parcel._id ? r.data : p))); // update from response, no re-fetch
    } catch (err) {
      if (!handleAuth(err)) setError(err.message);
    }
  };

  const visible = filter === 'All' ? parcels : parcels.filter((p) => p.status === filter); // derived at render
  const count = (s) => parcels.filter((p) => p.status === s).length;

  return (
    <section className="container page">
      <div className="pagehead row">
        <div><h1>My parcels</h1><p>Every parcel you have booked, newest first.</p></div>
        <Link to="/book" className="btn sm">Book new parcel</Link>
      </div>
      <div className="kpis">
        <div className="card kpi"><b>{parcels.length}</b><span>Total</span></div>
        <div className="card kpi"><b>{count('in-transit') + count('out-for-delivery')}</b><span>On the way</span></div>
        <div className="card kpi"><b>{count('delivered')}</b><span>Delivered</span></div>
      </div>
      <div className="filterbar">
        <label htmlFor="f">Filter by status</label>
        <select id="f" value={filter} onChange={(e) => setFilter(e.target.value)}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {loading && <div className="grid">{[1, 2, 3].map((i) => <div key={i} className="skel" />)}</div>}
      {!loading && error && <p className="error">{error}</p>}
      {!loading && !error && visible.length === 0 && (
        <div className="card empty"><h3>No parcels here yet</h3><p>Book your first parcel and it will show up here.</p></div>
      )}
      <div className="grid">
        {visible.map((p) => (
          <ParcelCard key={p._id} trackingId={p.trackingId} destinationCity={p.destinationCity} weightKg={p.weightKg}
            serviceType={p.serviceType} status={p.status} charge={p.charge} onCancel={cancel} />
        ))}
      </div>
    </section>
  );
}
