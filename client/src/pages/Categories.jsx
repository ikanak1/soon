import { Link } from 'react-router-dom';
import { useFetch } from '../api.js';
import { Status } from '../components.jsx';

export function Tiles({ products, className = 'tiles' }) {
  const byCategory = new Map(products.map((p) => [p.category, p.images[0]]));
  return (
    <div className={className}>
      {[...byCategory].map(([name, image]) => (
        <Link key={name} to={`/products?category=${encodeURIComponent(name)}`}>
          <img src={image} alt="" />{name}
        </Link>
      ))}
    </div>
  );
}

export default function Categories() {
  const { data, loading, error } = useFetch('/products');
  return (
    <>
      <h1>Shop by category</h1>
      {data ? <Tiles products={data} /> : <Status loading={loading} error={error} />}
    </>
  );
}
