import { useState } from 'react';
import { Link } from 'react-router-dom';
import { readStorage, writeStorage } from '../utils/storage.js';

export default function Cart() {
  const [cart, setCart] = useState(() => readStorage('freshcart-cart', []));
  const [message, setMessage] = useState('');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const update = (next) => { setCart(next); writeStorage('freshcart-cart', next); };
  const changeQty = (id, amount) => update(cart.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0));
  const placeOrder = () => {
    if (!cart.length) return;
    const orders = readStorage('freshcart-orders', []);
    orders.unshift({ id: Date.now(), items: cart, total, status: 'Order Placed', date: new Date().toLocaleString() });
    writeStorage('freshcart-orders', orders);
    update([]);
    setMessage('Your demo order has been placed successfully!');
  };
  return (
    <section className="page-container">
      <div className="page-title"><span className="eyebrow">YOUR BASKET</span><h1>Shopping cart</h1></div>
      {message && <div className="notice">{message} <Link to="/orders">View orders</Link></div>}
      {!cart.length ? <div className="empty-card"><div>🛒</div><h2>Your cart is waiting</h2><p>Add some fresh favourites to get started.</p><Link className="primary-button" to="/">Continue shopping</Link></div> :
        <div className="cart-layout"><div className="cart-list">{cart.map((item) => <article className="cart-item" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-item-info"><h3>{item.name}</h3><small>₹{item.price} / {item.unit}</small><div className="quantity"><button onClick={() => changeQty(item.id, -1)}>−</button><b>{item.quantity}</b><button onClick={() => changeQty(item.id, 1)}>＋</button></div></div><strong>₹{item.price * item.quantity}</strong></article>)}</div>
          <aside className="summary-card"><h2>Order summary</h2><div><span>Subtotal</span><b>₹{total}</b></div><div><span>Delivery</span><b className="free">FREE</b></div><hr /><div className="summary-total"><span>Total</span><strong>₹{total}</strong></div><button className="primary-button full-button" onClick={placeOrder}>Place demo order →</button><small className="muted">Demo only. No real payment is collected.</small></aside></div>}
    </section>
  );
}
