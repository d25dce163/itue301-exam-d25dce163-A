import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';
import { calcCharge } from '../utils/charge.js';

export default function BookParcelPage() {
  const { token } = useAuth();
  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({ originHubId: '', destinationCity: '', weightKg: '', serviceType: 'standard' });
  const [booked, setBooked] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api('/hubs').then((r) => setHubs(r.data.filter((h) => h.isOperational))).catch(() => setError('Could not load hubs.'));
  }, []);

  // Derived during render from the other state values, never stored in its own state.
  const estimate = calcCharge(form.weightKg, form.serviceType);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBooked(null); setBusy(true);
    try {
      const r = await api('/parcels', { method: 'POST', token, body: { ...form, weightKg: Number(form.weightKg) } });
      setBooked(r.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="container page">
      <div className="pagehead"><h1>Book a parcel</h1><p>Tell us where it is going. The price updates as you type.</p></div>
      <div className="book">
        <form className="card" onSubmit={submit}>
          <label htmlFor="hub">Origin hub</label>
          <select id="hub" required value={form.originHubId} onChange={set('originHubId')}>
            <option value="">Select a hub</option>
            {hubs.map((h) => <option key={h._id} value={h._id}>{h.name} · {h.city}</option>)}
          </select>
          <label htmlFor="city">Destination city</label>
          <input id="city" required placeholder="e.g. Mumbai" value={form.destinationCity} onChange={set('destinationCity')} />
          <label htmlFor="kg">Weight (kg)</label>
          <input id="kg" type="number" min="0.1" max="30" step="0.1" required placeholder="0.1 to 30" value={form.weightKg} onChange={set('weightKg')} />
          <label>Service type</label>
          <div className="svc-pick">
            {[['standard', 'Standard', 'Reliable, best value'], ['express', 'Express', 'Priority, 1.5× rate']].map(([v, t, d]) => (
              <button type="button" key={v} className={form.serviceType === v ? 'on' : ''} onClick={() => setForm({ ...form, serviceType: v })}>
                <b>{t}</b><span>{d}</span>
              </button>
            ))}
          </div>
          {error && <p className="error">{error}</p>}
          <button className="btn wide" disabled={busy}>{busy ? 'Booking…' : 'Book parcel'}</button>
        </form>
        <aside className="card summary">
          <h3>Price summary</h3>
          <div className="estimate">Estimated charge: <span>₹{estimate}</span></div>
          <p className="note">₹50 base + ₹20 per kg{form.serviceType === 'express' ? ', × 1.5 for express' : ''}, rounded to the nearest rupee.</p>
          {booked && (
            <div className="success">
              <b>Parcel booked</b>
              <p>Your tracking ID</p>
              <code>{booked.trackingId}</code>
              <p>Charge: ₹{booked.charge}</p>
              <Link to={`/track/${booked.trackingId}`} className="btn sm">Track this parcel</Link>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
