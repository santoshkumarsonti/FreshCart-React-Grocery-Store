import { readStorage } from '../utils/storage.js';

export default function Orders() {
  const orders = readStorage('freshcart-orders', []);
  return <section className="page-container"><div className="page-title"><span className="eyebrow">THANK YOU FOR SHOPPING</span><h1>My orders</h1><p>Your recent demo purchases appear here.</p></div>{orders.length ? <div className="orders-list">{orders.map((order) => <article className="order-card" key={order.id}><div className="order-heading"><b>Order #{String(order.id).slice(-6)}</b><span className="status-pill">{order.status}</span></div><small>{order.date}</small>{order.items.map((item) => <p key={item.id}>{item.name} × {item.quantity}</p>)}<strong>Total: ₹{order.total}</strong></article>)}</div> : <div className="empty-card"><div>📦</div><h2>No orders yet</h2><p>Your placed orders will show up here.</p></div>}</section>;
}
