import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { money } from '../api.js';
import { Qty } from '../components.jsx';

export default function CartPage() {
  const { items, setQty, remove, count, total } = useCart();
  if (!items.length) return <><h1>Your cart is empty</h1><Link to="/products">Find something you like</Link></>;
  return (
    <>
      <h1>Your cart</h1>
      {items.map((i) => (
        <div className="row" key={i._id}>
          <img src={i.image} alt="" />
          <Link to={`/products/${i._id}`}>{i.name}</Link>
          <Qty value={i.qty} onChange={(q) => setQty(i._id, q)} />
          <b>{money(i.price * i.qty)}</b>
          <button onClick={() => remove(i._id)}>Remove</button>
        </div>
      ))}
      <h2>{count} items, total {money(total)}</h2>
      <Link to="/checkout" className="primary">Proceed to checkout</Link>
    </>
  );
}
