hghgh
import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import Categories from './pages/Categories.jsx';
import OrderAgain from './pages/OrderAgain.jsx';
import Footer from './Footer.jsx';
import Policy from './pages/Policy.jsx';
import { useCart } from './CartContext.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import CartPage from './pages/CartPage.jsx';
import Checkout from './pages/Checkout.jsx';
import Confirmation from './pages/Confirmation.jsx';

const NotFound = () => <><h1>404: Page not found</h1><Link to="/">Go home</Link></>;

export default function App() {
  const { count } = useCart();
  const navigate = useNavigate();
  const address = localStorage.getItem('soon-address');
  const [term, setTerm] = useState('');

  function search(e) {
    e.preventDefault();
    navigate(`/products?search=${encodeURIComponent(term.trim())}`);
    setTerm('');
  }
  return (
    <>
      <header>
        <Link to="/" className="logo">Soon</Link>
        <Link to="/checkout" className="where">
          <b>Delivery in 3–7 days</b>
          <small>{address || 'Add your address at checkout'}</small>
        </Link>
        <form role="search" onSubmit={search}>
          <input type="search" placeholder="Search products" aria-label="Search products" value={term} onChange={(e) => setTerm(e.target.value)} />
          <button>Search</button>
        </form>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          <NavLink to="/again">Order again</NavLink>
          <NavLink to="/cart">🛒 Cart <span className="badge">{count}</span></NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:orderId" element={<Confirmation />} />
          <Route path="/policy/:page" element={<Policy />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/again" element={<OrderAgain />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <nav className="bottom" aria-label="Quick navigation">
        <NavLink to="/">🏠<span>Home</span></NavLink>
        <NavLink to="/again">🛍️<span>Order again</span></NavLink>
        <NavLink to="/categories">🔳<span>Categories</span></NavLink>
        <NavLink to="/cart">🛒<span>Cart ({count})</span></NavLink>
      </nav>
    </>
  );
}
