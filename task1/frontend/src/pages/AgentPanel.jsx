import { useState } from 'react';
import { FLOW } from '../utils/status.js';
import { SAMPLE_PARCELS } from '../utils/sampleParcels.js';

// Task 1: moves sample parcels forward locally. Task 2/3 connect it to PATCH /parcels/:id/status.
export default function AgentPanel() {
  const [parcels, setParcels] = useState(SAMPLE_PARCELS);
  const advance = (id) => setParcels((list) => list.map((p) => (p._id === id ? { ...p, status: FLOW[FLOW.indexOf(p.status) + 1] } : p)));
  return (
    <section className="container page">
      <div className="pagehead"><h1>Agent panel</h1><p>Move parcels to their next delivery stage.</p></div>
      <div className="card tablewrap">
        <table>
          <thead><tr><th>Tracking ID</th><th>Destination</th><th>Status</th><th /></tr></thead>
          <tbody>
            {parcels.map((p) => {
              const next = FLOW[FLOW.indexOf(p.status) + 1];
              return (
                <tr key={p._id}>
                  <td><code>{p.trackingId}</code></td><td>{p.destinationCity}</td><td><span className="pill dark">{p.status}</span></td>
                  <td>{next ? <button className="btn sm" onClick={() => advance(p._id)}>Move to {next}</button> : <span className="note">No further steps</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
