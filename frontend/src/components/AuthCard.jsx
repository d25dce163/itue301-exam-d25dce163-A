import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// Task 1: demo sign-in (no API yet). Real JWT login is added in Task 2 and Task 3.
export default function AuthCard() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', role: 'customer' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    login({ name: form.name || 'Demo user', email: form.email, role: form.role }, 'demo-token');
    navigate(form.role === 'agent' ? '/agent' : '/my-parcels');
  };

  return (
    <form className="card auth" onSubmit={submit}>
      <label htmlFor="name">Name</label>
      <input id="name" value={form.name} onChange={set('name')} />
      <label htmlFor="email">Email</label>
      <input id="email" type="email" required value={form.email} onChange={set('email')} />
      <label htmlFor="role">Sign in as</label>
      <select id="role" value={form.role} onChange={set('role')}>
        <option value="customer">Customer</option>
        <option value="agent">Delivery agent</option>
      </select>
      <button className="btn wide">Continue</button>
      <p className="note">Demo sign-in for this stage. Real accounts arrive with the API.</p>
    </form>
  );
}
