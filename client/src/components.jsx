import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext.jsx';
import { money } from './api.js';

export function Status({ loading, error }) {
  if (loading) return <p>Loading…</p>;
  return <p role="alert">{error}. <Link to="/products">Browse products</Link></p>;
}

export function AddButton({ product, qty = 1 }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  function click() {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }
  return <button className="primary" onClick={click}>{added ? '✓ Added' : '+ Add to cart'}</button>;
}

function CardAdd({ product }) {
  const { items, add, setQty, remove } = useCart();
  const line = items.find((i) => i._id === product._id);
  if (!line) return <button className="add" onClick={() => add(product)}>ADD</button>;
  return (
    <span className="stepper">
      <button aria-label="Decrease quantity" onClick={() => (line.qty === 1 ? remove(line._id) : setQty(line._id, line.qty - 1))}>−</button>
      <b>{line.qty}</b>
      <button aria-label="Increase quantity" onClick={() => setQty(line._id, line.qty + 1)}>+</button>
    </span>
  );
}

export function Grid({ products }) {
  if (!products.length) return <p>No products match. Try widening your filters.</p>;
  return (
    <div className="grid">
      {products.map((p) => (
        <article key={p._id}>
          <Link to={`/products/${p._id}`}>
            <img src={p.images[0]} alt={p.name} />
            <h3>{p.name}</h3>
          </Link>
          <div className="buy">
            <b>{money(p.price)}</b>
            <CardAdd product={p} />
          </div>
        </article>
      ))}
    </div>
  );
}

export function Qty({ value, onChange }) {
  return (
    <span className="qty">
      <button aria-label="Decrease quantity" onClick={() => onChange(Math.max(1, value - 1))}>−</button>
      <b>{value}</b>
      <button aria-label="Increase quantity" onClick={() => onChange(Math.min(10, value + 1))}>+</button>
    </span>
  );
}
