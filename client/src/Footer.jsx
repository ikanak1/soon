import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div><h3>Soon</h3><p>Good things, coming to you soon.</p></div>
      <div>
        <h3>Quick links</h3>
        <Link to="/">Home</Link><Link to="/products">All products</Link><Link to="/cart">Your cart</Link>
      </div>
      <div>
        <h3>Help</h3>
        <Link to="/policy/returns">Return policy</Link><Link to="/policy/shipping">Shipping policy</Link>
        <Link to="/policy/privacy">Privacy policy</Link><Link to="/policy/contact">Contact us</Link>
      </div>
    </footer>
  );
}
