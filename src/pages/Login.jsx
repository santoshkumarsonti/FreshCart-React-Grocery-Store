import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { readStorage, writeStorage } from '../utils/storage.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    const users = readStorage('freshcart-users', []);
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return alert('Incorrect email or password. Please sign up first.');
    writeStorage('freshcart-current-user', { name: user.name, email: user.email });
    alert(`Welcome, ${user.name}!`);
    navigate('/');
  };
  return <section className="auth-page"><form className="auth-card" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h1>Log in</h1><p>Good to see you again.</p><label>Email address<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label><label>Password<input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Your password" /></label><button className="primary-button full-button">Log in</button><small>New to FreshCart? <Link to="/signup">Create an account</Link></small></form></section>;
}
