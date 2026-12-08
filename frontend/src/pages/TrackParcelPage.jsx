import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api.js';
import StatusTimeline from '../components/StatusTimeline.jsx';

// Public page: anyone with a tracking ID can see the parcel status.
export default function TrackParcelPage() {
  const { trackingId } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState(trackingId || '');
  const [parcel, setParcel] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!trackingId) { setParcel(null); return; }
    setLoading(true); setError('');
    api(`/parcels/track/${trackingId}`)
      .then((r) => setParcel(r.data))
      .catch((err) => { setParcel(null); setError(err.status === 404 ? 'No parcel found with that tracking ID.' : 'Could not fetch tracking details. Please try again.'); })
      .finally(() => setLoading(false));
  }, [trackingId]);

  const submit = (e) => { e.preventDefault(); if (input.trim()) navigate(`/track/${input.trim()}`); };

  return (
    <section className="container page narrow">
      <div className="pagehead"><h1>Track your parcel</h1><p>Enter the tracking ID you received when booking.</p></div>
      <form className="trackbar big" onSubmit={submit}>
        <input aria-label="Tracking ID" placeholder="e.g. SP1733650000123" value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn">Track</button>
      </form>
      {loading && <div className="skel tall" />}
      {error && <p className="error">{error}</p>}
      {parcel && (
        <div className="card track">
          <div className="pcard-top"><code className="tid">{parcel.trackingId}</code><span className="pill dark">{parcel.status}</span></div>
          <StatusTimeline status={parcel.status} from={parcel.originHubId?.city} to={parcel.destinationCity} />
          <dl className="trackdl">
            <div><dt>From</dt><dd>{parcel.originHubId?.name}</dd></div>
            <div><dt>To</dt><dd>{parcel.destinationCity}</dd></div>
            <div><dt>Weight</dt><dd>{parcel.weightKg} kg</dd></div>
            <div><dt>Service</dt><dd>{parcel.serviceType}</dd></div>
            <div><dt>Booked</dt><dd>{new Date(parcel.createdAt).toLocaleDateString('en-IN')}</dd></div>
            <div><dt>Last update</dt><dd>{new Date(parcel.updatedAt).toLocaleString('en-IN')}</dd></div>
          </dl>
        </div>
      )}
    </section>
  );
}
