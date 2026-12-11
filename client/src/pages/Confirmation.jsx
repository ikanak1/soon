import { Link, useParams } from 'react-router-dom';
import { money, useFetch } from '../api.js';
import { Status } from '../components.jsx';

export default function Confirmation() {
  const { orderId } = useParams();
  const { data: o, loading, error } = useFetch(`/orders/${orderId}`);
  if (!o) return <Status loading={loading} error={error} />;
  const s = o.shipping;
  return (
    <>
      <h1>Order placed. Thank you, {s.name}!</h1>
      <p>Order ID: {o._id}</p>
      <ul>{o.items.map((i) => <li key={i._id}>{i.name} × {i.qty}: {money(i.price * i.qty)}</li>)}</ul>
      <p>Shipping to: {s.address}, {s.city} {s.pincode}. Phone {s.phone}</p>
      <h2>{o.payment === 'COD' ? `Pay ${money(o.total)} on delivery` : `Total paid (demo): ${money(o.total)}`}</h2>
      <Link to="/products">Continue shopping</Link>
    </>
  );
}
