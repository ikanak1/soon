import { Link } from 'react-router-dom';
import { useFetch } from '../api.js';
import { Grid, Status } from '../components.jsx';

export default function OrderAgain() {
  const ids = JSON.parse(localStorage.getItem('soon-orders') || '[]');
  const { data, loading, error } = useFetch('/products');
  const orders = useFetch(ids.length ? `/orders/${ids[0]}` : '/categories');

  if (!ids.length) {
    return (
      <>
        <h1>🛒 Reordering will be easy</h1>
        <p>Items from your latest order will show up here.</p>
        <Link to="/products">Start shopping</Link>
      </>
    );
  }
  if (!data || !orders.data) return <Status loading={loading || orders.loading} error={error || orders.error} />;
  const bought = new Set(orders.data.items.map((i) => i.productId));
  return (
    <>
      <h1>Order again</h1>
      <Grid products={data.filter((p) => bought.has(p._id))} />
    </>
  );
}
