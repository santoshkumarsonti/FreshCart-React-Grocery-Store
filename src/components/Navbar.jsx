import { Link, NavLink } from 'react-router-dom';
import { readStorage } from '../utils/storage.js';

export default function Navbar() {
  const cart = readStorage('freshcart-cart', []);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-icon">🥬</span> FreshCart</Link>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/signup" className="nav-signup">Sign up</NavLink>
        <NavLink to="/cart" className="cart-link">🛒 Cart <span>{count}</span></NavLink>
      </nav>
    </header>
  );
}
