import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { money, useFetch } from '../api.js';
import { AddButton, Qty, Status } from '../components.jsx';

export default function ProductDetails() {
  const { productId } = useParams();
  const { data: p, loading, error } = useFetch(`/products/${productId}`);
  const [qty, setQty] = useState(1);
  const [pick, setPick] = useState(0);
  if (!p) return <Status loading={loading} error={error} />;
  const n = p.images.length;
  const step = (by) => setPick((pick + by + n) % n);

  return (
    <div className="split">
      <div>
        <div className="stage">
          <img className="photo" src={p.images[pick] || p.images[0]} alt={`${p.name}, photo ${pick + 1} of ${n}`} />
          {n > 1 && <>
            <button className="prev" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
            <button className="next" aria-label="Next photo" onClick={() => step(1)}>›</button>
          </>}
        </div>
        <div className="thumbs">
          {p.images.map((src, i) => (
            <button key={i} aria-label={`Image ${i + 1}`} aria-pressed={pick === i} onClick={() => setPick(i)}><img src={src} alt="" /></button>
          ))}
        </div>
      </div>
      <div>
        <h1>{p.name}</h1>
        <p>{p.category}</p>
        <h2>{money(p.price)}</h2>
        <p>{p.description}</p>
        <Qty value={qty} onChange={setQty} /> <AddButton product={p} qty={qty} />
      </div>
    </div>
  );
}
