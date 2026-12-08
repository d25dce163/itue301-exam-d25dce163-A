import { FLOW, STATUS_LABEL, progressOf } from '../utils/status.js';

// Route bar (truck moves with progress) + step timeline.
export default function StatusTimeline({ status, from, to }) {
  const idx = FLOW.indexOf(status);
  if (status === 'cancelled') return <p className="cancelled-note">This parcel was cancelled and will not be delivered.</p>;
  return (
    <div>
      <div className="route">
        <span className="rp">{from}</span>
        <div className="rline"><i style={{ width: `${progressOf(status)}%` }} /><b style={{ left: `${progressOf(status)}%` }} /></div>
        <span className="rp">{to}</span>
      </div>
      <ol className="tl">
        {FLOW.map((s, i) => (
          <li key={s} className={i < idx ? 'done' : i === idx ? 'now' : ''}><span />{STATUS_LABEL[s]}</li>
        ))}
      </ol>
    </div>
  );
}
