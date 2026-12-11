import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../api.js';
import { Grid, Status } from '../components.jsx';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const categories = useFetch('/categories').data || [];
  const { data, loading, error } = useFetch(`/products?${params}`);

  function update(key, value) {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  }

  return (
    <>
      <h1>{params.get('category') || 'All products'}</h1>
      <div className="chips">
        {['', ...categories].map((c) => (
          <button key={c} aria-pressed={(params.get('category') || '') === c} onClick={() => update('category', c)}>{c || 'All'}</button>
        ))}
      </div>
      <div className="filters">
        <input type="search" placeholder="Search by name or type" aria-label="Search products" value={params.get('search') || ''} onChange={(e) => update('search', e.target.value)} />
        <input type="number" min="0" placeholder="Min price" value={params.get('minPrice') || ''} onChange={(e) => update('minPrice', e.target.value)} />
        <input type="number" min="0" placeholder="Max price" value={params.get('maxPrice') || ''} onChange={(e) => update('maxPrice', e.target.value)} />
        <button onClick={() => setParams({})}>Clear filters</button>
      </div>
      {data ? <Grid products={data} /> : <Status loading={loading} error={error} />}
    </>
  );
}
