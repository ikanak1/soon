import { Link } from 'react-router-dom';
import { useFetch } from '../api.js';
import { Grid, Status } from '../components.jsx';
import { Tiles } from './Categories.jsx';

export default function Home() {
  const { data, loading, error } = useFetch('/products');
  if (!data) return <Status loading={loading} error={error} />;
  return (
    <>
      <section className="hero">
        <h1>Festive picks at Soon</h1>
        <p>Free delivery on every order. Cash on delivery available.</p>
        <Tiles className="deals" products={data.filter((p) => ['Smartphones', 'Furniture', 'Kitchen', "Women's Bags"].includes(p.category))} />
      </section>
      <h2>Bestsellers</h2>
      <Grid products={data.filter((p) => p.featured)} />
      <h2>Shop by category</h2>
      <Tiles products={data} />
      <p><Link to="/products">See all products</Link></p>
    </>
  );
}
