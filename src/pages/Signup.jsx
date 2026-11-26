import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { readStorage, writeStorage } from '../utils/storage.js';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    const users = readStorage('freshcart-users', []);
    if (users.some((u) => u.email.toLowerCase() === form.email.toLowerCase())) return alert('This email is already registered.');
    writeStorage('freshcart-users', [...users, form]);
    alert('Account created! Please log in.');
    navigate('/login');
  };
  return <section className="auth-page"><form className="auth-card" onSubmit={submit}><span className="eyebrow">JOIN FRESHCART</span><h1>Create account</h1><p>Sign up to make grocery shopping simple.</p><label>Full name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label><label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label>Password<input required minLength="6" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="At least 6 characters" /></label><button className="primary-button full-button">Create account</button><small>Already registered? <Link to="/login">Log in</Link></small></form></section>;
}
