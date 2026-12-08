import { useState } from 'react';
import { calcCharge } from '../utils/charge.js';
import { SAMPLE_HUBS } from '../utils/sampleParcels.js';

export default function BookParcelPage() {
  const [form, setForm] = useState({ originHub: '', destinationCity: '', weightKg: '', serviceType: 'standard' });
  const [sent, setSent] = useState(false);
  const estimate = calcCharge(form.weightKg, form.serviceType); // derived during render, not stored in state
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <section className="container page">
      <div className="pagehead"><h1>Book a parcel</h1><p>Tell us where it is going. The price updates as you type.</p></div>
      <div className="book">
        <form className="card" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label htmlFor="hub">Origin hub</label>
          <select id="hub" required value={form.originHub} onChange={set('originHub')}>
            <option value="">Select a hub</option>
            {SAMPLE_HUBS.map((h) => <option key={h}>{h}</option>)}
          </select>
          <label htmlFor="city">Destination city</label>
          <input id="city" required value={form.destinationCity} onChange={set('destinationCity')} />
          <label htmlFor="kg">Weight (kg)</label>
          <input id="kg" type="number" min="0.1" max="30" step="0.1" required value={form.weightKg} onChange={set('weightKg')} />
          <label htmlFor="svc">Service type</label>
          <select id="svc" value={form.serviceType} onChange={set('serviceType')}>
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
          <button className="btn wide">Book parcel</button>
        </form>
        <aside className="card summary">
          <h3>Price summary</h3>
          <div className="estimate">Estimated charge: <span>₹{estimate}</span></div>
          <p className="note">₹50 base + ₹20 per kg, × 1.5 for express, rounded to the nearest rupee.</p>
          {sent && <p>Preview only: booking connects to the server in the next task.</p>}
        </aside>
      </div>
    </section>
  );
}
