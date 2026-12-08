import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { token, role, customer, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/book', label: 'Book Parcel' },
    { to: '/my-parcels', label: 'My Parcels' },
    { to: '/track', label: 'Track Parcel' },
    ...(role === 'agent' || role === 'admin' ? [{ to: '/agent', label: 'Agent Panel' }] : []),
  ];
  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));
  const out = () => { logout(); setOpen(false); navigate('/'); };

  return (
    <header className="nav">
      <div className="nav-in">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="logo-mark"><i /></span><span>Swift<b>Parcel</b></span>
        </Link>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav className={`links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={isActive(l.to) ? 'active' : ''} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <span className="nav-sp" />
          {token ? (
            <>
              <span className="avatar" title={customer?.email}>{customer?.name?.[0]?.toUpperCase()}</span>
              <span className="who">{customer?.name}</span>
              <button className="btn ghost sm" onClick={out}>Logout</button>
            </>
          ) : (
            <Link to="/#login" className="btn sm" onClick={() => setOpen(false)}>Login / Register</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
