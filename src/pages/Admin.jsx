import { useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

export default function Admin() {
  const [products, setProducts] = useState(() => readStorage('freshcart-admin-products', []));
  const [form, setForm] = useState({ name: '', category: 'Fruits', price: '', unit: '1 kg' });
  const addProduct = (e) => {
    e.preventDefault();
    const item = { ...form, id: Date.now(), price: Number(form.price), emoji: '🛍️', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600' };
    const next = [...products, item];
    setProducts(next); writeStorage('freshcart-admin-products', next);
    setForm({ name: '', category: 'Fruits', price: '', unit: '1 kg' });
  };
  const remove = (id) => { const next = products.filter((p) => p.id !== id); setProducts(next); writeStorage('freshcart-admin-products', next); };
  const orders = readStorage('freshcart-orders', []);
  return <section className="page-container"><div className="page-title"><span className="eyebrow">STORE MANAGEMENT</span><h1>Admin dashboard</h1><p>Manage demo products and review customer orders.</p></div><div className="admin-grid"><form className="admin-form-card" onSubmit={addProduct}><h2>Add a product</h2><label>Product name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Fruits</option><option>Vegetables</option><option>Dairy</option><option>Bakery</option><option>Drinks</option></select></label><label>Price (₹)<input required min="1" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label><label>Unit<input value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} /></label><button className="primary-button full-button">＋ Add product</button></form><div className="admin-list-card"><h2>Your added products ({products.length})</h2>{products.length ? products.map((p) => <div className="admin-row" key={p.id}><span>{p.name} <small>₹{p.price}</small></span><button className="remove-button" onClick={() => remove(p.id)}>Delete</button></div>) : <p className="muted">No admin products added yet.</p>}</div></div><div className="admin-list-card order-admin"><h2>Recent orders ({orders.length})</h2>{orders.length ? orders.map((o) => <div className="admin-row" key={o.id}><span>Order #{String(o.id).slice(-6)} · {o.date}</span><b>₹{o.total}</b></div>) : <p className="muted">No orders yet.</p>}</div><p className="demo-warning">Demo note: this admin page is not password-protected. Add secure backend authentication before real deployment.</p></section>;
}
