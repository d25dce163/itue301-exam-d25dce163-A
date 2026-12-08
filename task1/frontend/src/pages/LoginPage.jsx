import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import AuthCard from '../components/AuthCard.jsx';
import Landing from '../components/Landing.jsx';

// The heavy Three.js scene is its own chunk and only loads on this page.
const Hero3D = lazy(() => import('../components/Hero3D.jsx'));

// If WebGL is unavailable the page still works.
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="scene-fallback">3D preview unavailable on this device</div> : this.props.children; }
}

export default function LoginPage() {
  const { token, customer, role } = useAuth();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [trackId, setTrackId] = useState('');

  useEffect(() => { // "/#login" scrolls to the auth section
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [hash]);

  const track = (e) => { e.preventDefault(); if (trackId.trim()) navigate(`/track/${trackId.trim()}`); };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="badge"><i /> Same-day pickups across Gujarat</span>
            <h1>Deliver More. <span>Worry Less.</span></h1>
            <p className="lead">SwiftParcel lets you book a parcel in a minute, see the price upfront and follow it from our hub to your customer's door.</p>
            <div className="hero-cta">
              <Link to="/book" className="btn">Book a Parcel</Link>
              <Link to="/track" className="btn ghost">Track Your Parcel</Link>
            </div>
            <form className="trackbar" onSubmit={track}>
              <input aria-label="Tracking ID" placeholder="Enter your tracking ID, e.g. SP1733650000123" value={trackId} onChange={(e) => setTrackId(e.target.value)} />
              <button className="btn sm">Track</button>
            </form>
            <div className="mini-stats"><div><b>48K+</b><span>Parcels delivered</span></div><div><b>99%</b><span>On time</span></div><div><b>24/7</b><span>Support</span></div></div>
          </div>
          <div className="hero-3d">
            <SceneBoundary>
              <Suspense fallback={<div className="scene-fallback"><i className="spin" />Loading 3D scene…</div>}><Hero3D /></Suspense>
            </SceneBoundary>
          </div>
        </div>
      </section>
      <Landing />
      <section className="section tint" id="login">
        <div className="container authwrap">
          <div>
            <h2 className="sh">{token ? `Welcome back, ${customer?.name}` : 'Your account'}</h2>
            <p className="ssub left">{token ? 'You are logged in. Jump straight to what you need.' : 'Log in to book parcels, follow your deliveries and manage your history.'}</p>
            {token && (
              <div className="hero-cta">
                <Link to={role === 'agent' || role === 'admin' ? '/agent' : '/my-parcels'} className="btn">Open dashboard</Link>
                <Link to="/book" className="btn ghost">Book a parcel</Link>
              </div>
            )}
          </div>
          {!token && <AuthCard />}
        </div>
      </section>
    </>
  );
}
