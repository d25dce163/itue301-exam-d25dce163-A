import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import { FLOW } from '../utils/status.js';

// Agents see every parcel, move it to the next stage, and switch hubs on or off.
export default function AgentPanel() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [parcels, setParcels] = useState([]);
  const [hubs, setHubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fail = (err) => {
    if (err.status === 401) { logout(); navigate('/'); return; }
    setError(err.message);
  };

  useEffect(() => {
    Promise.all([api('/parcels', { token }), api('/hubs')])
      .then(([p, h]) => { setParcels(p.data); setHubs(h.data); })
      .catch(() => setError('Unable to load agent data. Please try again.'))
      .finally(() => setLoading(false));
  }, [token]);

  const advance = async (id) => {
    try {
      const r = await api(`/parcels/${id}/status`, { method: 'PATCH', token });
      setParcels((list) => list.map((p) => (p._id === id ? { ...p, status: r.data.status } : p)));
    } catch (err) { fail(err); }
  };
  const toggleHub = async (id) => {
    try {
      const r = await api(`/hubs/${id}`, { method: 'PATCH', token });
      setHubs((list) => list.map((h) => (h._id === id ? r.data : h)));
    } catch (err) { fail(err); }
  };

  return (
    <section className="container page">
      <div className="pagehead"><h1>Agent panel</h1><p>Update parcel status and manage hub availability.</p></div>
      {error && <p className="error">{error}</p>}
      {loading ? <div className="skel tall" /> : (
        <>
          <h2 className="sh sm">Hubs</h2>
          <div className="hubs">
            {hubs.map((h) => (
              <div className="card hub" key={h._id}>
                <b>{h.name}</b><span>{h.city} · {h.pincode}</span>
                <button className={`btn sm ${h.isOperational ? 'ghost' : ''}`} onClick={() => toggleHub(h._id)}>
                  {h.isOperational ? 'Operational · set offline' : 'Offline · set operational'}
                </button>
              </div>
            ))}
          </div>
          <h2 className="sh sm">Parcels</h2>
          <div className="card tablewrap">
            <table>
              <thead><tr><th>Tracking ID</th><th>Customer</th><th>Destination</th><th>Status</th><th /></tr></thead>
              <tbody>
                {parcels.map((p) => {
                  const next = FLOW[FLOW.indexOf(p.status) + 1];
                  return (
                    <tr key={p._id}>
                      <td><code>{p.trackingId}</code></td>
                      <td>{p.customerId?.name || '-'}</td>
                      <td>{p.destinationCity}</td>
                      <td><span className="pill dark">{p.status}</span></td>
                      <td>{next ? <button className="btn sm" onClick={() => advance(p._id)}>Move to {next}</button> : <span className="note">No further steps</span>}</td>
                    </tr>
                  );
                })}
                {parcels.length === 0 && <tr><td colSpan="5" className="note">No parcels booked yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
