import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';

// Login / register card. Talks to the real API and stores the JWT in AuthContext.
export default function AuthCard() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setBusy(true);
    try {
      if (mode === 'register') await api('/auth/register', { method: 'POST', body: form });
      const { token, customer } = await api('/auth/login', { method: 'POST', body: { email: form.email, password: form.password } });
      login(customer, token);
      navigate(customer.role === 'agent' || customer.role === 'admin' ? '/agent' : '/my-parcels');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card auth" onSubmit={submit}>
      <div className="tabs">
        <button type="button" className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>Login</button>
        <button type="button" className={mode === 'register' ? 'on' : ''} onClick={() => setMode('register')}>Register</button>
      </div>
      {mode === 'register' && (
        <>
          <label htmlFor="name">Full name</label>
          <input id="name" required value={form.name} onChange={set('name')} />
          <label htmlFor="phone">Phone</label>
          <input id="phone" value={form.phone} onChange={set('phone')} />
        </>
      )}
      <label htmlFor="email">Email</label>
      <input id="email" type="email" required value={form.email} onChange={set('email')} />
      <label htmlFor="password">Password</label>
      <input id="password" type="password" required minLength={6} value={form.password} onChange={set('password')} />
      {error && <p className="error">{error}</p>}
      <button className="btn wide" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Login' : 'Create account'}</button>
    </form>
  );
}
