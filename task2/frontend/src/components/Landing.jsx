import { Link } from 'react-router-dom';
import Icon from './Icons.jsx';
import useInView from '../hooks/useInView.js';
import { useEffect, useState } from 'react';

const STEPS = [
  { icon: 'box', t: 'Book online', d: 'Choose a hub, enter the destination and weight. The price is shown before you confirm.' },
  { icon: 'truck', t: 'We collect and move it', d: 'Your parcel is picked up at the hub and moves city to city with a status update at every stage.' },
  { icon: 'pin', t: 'Delivered to the door', d: 'Follow the route live and receive it at the destination address.' },
];
const SERVICES = [
  { icon: 'truck', t: 'Standard delivery', d: 'Dependable doorstep delivery at ₹50 plus ₹20 per kg.', tag: 'Best value' },
  { icon: 'bolt', t: 'Express delivery', d: 'Priority handling and faster routes at 1.5 times the standard rate.', tag: 'Fastest' },
  { icon: 'route', t: 'Live tracking', d: 'Enter a tracking ID and see exactly where your parcel is, no login needed.', tag: 'Free' },
];
const STATS = [{ n: 48000, s: '+', l: 'Parcels delivered' }, { n: 120, s: '+', l: 'Cities covered' }, { n: 99, s: '%', l: 'On-time delivery' }, { n: 24, s: '/7', l: 'Customer support' }];
const WHY = [
  { icon: 'shield', t: 'Secure handling', d: 'Every parcel is logged at each hub from pickup to delivery.' },
  { icon: 'clock', t: 'Clear pricing', d: 'A fixed formula and an instant estimate. No hidden charges.' },
  { icon: 'route', t: 'Real-time status', d: 'Booked, in transit, out for delivery, delivered: always visible.' },
  { icon: 'headset', t: 'Human support', d: 'Our team is reachable all day for any delivery question.' },
];

function Counter({ n, s, l }) {
  const [ref, seen] = useInView();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let f = 0;
    const id = setInterval(() => { f += 1; setV(Math.round((n * f) / 40)); if (f >= 40) clearInterval(id); }, 30);
    return () => clearInterval(id);
  }, [seen, n]);
  return <div ref={ref} className="stat"><strong>{v.toLocaleString('en-IN')}{s}</strong><span>{l}</span></div>;
}

export default function Landing() {
  return (
    <>
      <section className="section container">
        <h2 className="sh">How it works</h2>
        <p className="ssub">Three steps from your door to theirs.</p>
        <div className="steps">
          {STEPS.map((x, i) => (
            <div className="card step" key={x.t}><span className="stepn">{i + 1}</span><div className="ico"><Icon name={x.icon} /></div><h3>{x.t}</h3><p>{x.d}</p></div>
          ))}
        </div>
      </section>
      <section className="section tint">
        <div className="container">
          <h2 className="sh">Our services</h2>
          <p className="ssub">Pick the speed that suits the parcel.</p>
          <div className="cards3">
            {SERVICES.map((x) => (
              <div className="card svc" key={x.t}><div className="ico blue"><Icon name={x.icon} /></div><span className="tagp">{x.tag}</span><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark">
        <div className="container stats">{STATS.map((s) => <Counter key={s.l} {...s} />)}</div>
      </section>
      <section className="section container">
        <h2 className="sh">Why choose SwiftParcel</h2>
        <p className="ssub">Built so sending a parcel feels simple.</p>
        <div className="why">
          {WHY.map((x) => (<div className="whyi" key={x.t}><div className="ico"><Icon name={x.icon} /></div><div><h3>{x.t}</h3><p>{x.d}</p></div></div>))}
        </div>
        <div className="cta-band">
          <div><h2>Ready to send your first parcel?</h2><p>Create a free account and book in under a minute.</p></div>
          <Link to="/#login" className="btn">Get started</Link>
        </div>
      </section>
    </>
  );
}
