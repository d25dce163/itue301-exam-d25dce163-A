import { Link } from 'react-router-dom';

// Presentational only: receives data and an onCancel callback, never calls the API.
const STATUS_COLORS = {
  booked: '#1f5bff',
  'in-transit': '#ff8a00',
  'out-for-delivery': '#7c4dff',
  delivered: '#16a34a',
  cancelled: '#8b93a7',
};

export default function ParcelCard({ trackingId, destinationCity, weightKg, serviceType, status, charge, onCancel }) {
  return (
    <article className="pcard">
      <div className="pcard-top">
        <code className="tid">{trackingId}</code>
        <span className="pill" style={{ background: STATUS_COLORS[status] }}>{status}</span>
      </div>
      <h3>
        {destinationCity}
        {serviceType === 'express' && <span className="express">EXPRESS</span>}
      </h3>
      <dl>
        <div><dt>Weight</dt><dd>{weightKg} kg</dd></div>
        <div><dt>Service</dt><dd>{serviceType}</dd></div>
        <div><dt>Charge</dt><dd>₹{charge}</dd></div>
      </dl>
      <div className="pcard-actions">
        <Link to={`/track/${trackingId}`} className="btn ghost sm">Track</Link>
        {status === 'booked' && <button className="btn danger sm" onClick={() => onCancel(trackingId)}>Cancel</button>}
      </div>
    </article>
  );
}
