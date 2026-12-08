import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StatusTimeline from '../components/StatusTimeline.jsx';
import { SAMPLE_PARCELS } from '../utils/sampleParcels.js';

// Task 1: looks the ID up in sample data. Task 2 switches to the public tracking API.
export default function TrackParcelPage() {
  const { trackingId } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState(trackingId || '');
  const parcel = SAMPLE_PARCELS.find((p) => p.trackingId === trackingId);

  return (
    <section className="container page narrow">
      <div className="pagehead"><h1>Track your parcel</h1><p>Try SP1733650000002 to see a parcel in transit.</p></div>
      <form className="trackbar big" onSubmit={(e) => { e.preventDefault(); if (input.trim()) navigate(`/track/${input.trim()}`); }}>
        <input aria-label="Tracking ID" value={input} onChange={(e) => setInput(e.target.value)} placeholder="e.g. SP1733650000002" />
        <button className="btn">Track</button>
      </form>
      {trackingId && !parcel && <p className="error">No parcel found with that tracking ID.</p>}
      {parcel && (
        <div className="card track">
          <div className="pcard-top"><code className="tid">{parcel.trackingId}</code><span className="pill dark">{parcel.status}</span></div>
          <StatusTimeline status={parcel.status} from={parcel.originHubId.city} to={parcel.destinationCity} />
        </div>
      )}
    </section>
  );
}
