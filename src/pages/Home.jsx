import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import products from '../data/products.js';
import { readStorage, writeStorage } from '../utils/storage.js';

const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Drinks'];

export default function Home() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [notice, setNotice] = useState('');
  const allProducts = [...products, ...readStorage('freshcart-admin-products', [])];
  const filtered = useMemo(() => allProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'All' || p.category === category)
  ), [search, category, allProducts.length]);

  const addToCart = (product) => {
    const cart = readStorage('freshcart-cart', []);
    const found = cart.find((item) => item.id === product.id);
    if (found) found.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    writeStorage('freshcart-cart', cart);
    setNotice(`${product.name} added to your cart`);
    window.setTimeout(() => setNotice(''), 2200);
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">FRESHNESS AT YOUR DOORSTEP</span>
          <h1>Good food.<br /><em>Good mood.</em></h1>
          <p>Shop farm-fresh groceries and everyday essentials at great prices.</p>
          <a href="#shop" className="primary-button">Shop groceries <span>→</span></a>
          <div className="hero-points"><span>✓ Fresh picks</span><span>✓ Great prices</span><span>✓ Easy shopping</span></div>
        </div>
        <div className="hero-art"><div className="hero-circle">🥑</div><span className="float fruit-one">🍊</span><span className="float fruit-two">🥦</span><span className="float fruit-three">🍓</span><div className="delivery-tag">🚲 Fresh delivery</div></div>
      </section>
      <section className="benefits">
        <div><span>🌱</span><p><b>Fresh quality</b><small>Carefully selected</small></p></div>
        <div><span>🚚</span><p><b>Quick delivery</b><small>To your doorstep</small></p></div>
        <div><span>💚</span><p><b>Best value</b><small>Everyday savings</small></p></div>
      </section>
      <section className="shop-section" id="shop">
        <div className="section-heading"><div><span className="eyebrow">FROM OUR STORE</span><h2>Shop our <em>fresh picks</em></h2></div><p>Everyday essentials, all in one place.</p></div>
        <div className="shop-tools">
          <div className="category-list">{categories.map((cat) => <button key={cat} className={category === cat ? 'category active' : 'category'} onClick={() => setCategory(cat)}>{cat}</button>)}</div>
          <input className="search-input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="⌕  Search groceries..." />
        </div>
        {notice && <div className="notice">{notice}</div>}
        <div className="product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div>
        {filtered.length === 0 && <p className="empty-state">No products found. Try another search.</p>}
      </section>
    </>
  );
}
