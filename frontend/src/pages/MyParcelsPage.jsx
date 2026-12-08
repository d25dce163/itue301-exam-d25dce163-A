import { useState } from 'react';
import ParcelCard from '../components/ParcelCard.jsx';
import { SAMPLE_PARCELS } from '../utils/sampleParcels.js';

// Task 1: sample data only. Task 2 replaces this with GET /api/v1/parcels/my.
export default function MyParcelsPage() {
  const [parcels, setParcels] = useState(SAMPLE_PARCELS);
  const cancel = (trackingId) =>
    setParcels((list) => list.map((p) => (p.trackingId === trackingId ? { ...p, status: 'cancelled' } : p)));

  return (
    <section className="container page">
      <div className="pagehead"><h1>My parcels</h1><p>Every parcel you have booked.</p></div>
      <div className="grid">
        {parcels.map((p) => (
          <ParcelCard key={p._id} trackingId={p.trackingId} destinationCity={p.destinationCity} weightKg={p.weightKg}
            serviceType={p.serviceType} status={p.status} charge={p.charge} onCancel={cancel} />
        ))}
      </div>
    </section>
  );
}
