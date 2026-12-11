import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { api, money } from '../api.js';

const fields = [
  ['name', 'Full name', /^.{2,}$/, 'Enter your name'],
  ['email', 'Email', /^\S+@\S+\.\S+$/, 'Enter a valid email'],
  ['phone', 'Mobile number', /^[6-9]\d{9}$/, 'Enter a 10 digit mobile number'],
  ['address', 'Address', /^.{8,}$/, 'Enter your full address'],
  ['city', 'City', /^.{2,}$/, 'Enter your city'],
  ['pincode', 'PIN code', /^\d{6}$/, 'Enter a 6 digit PIN code'],
];

export default function Checkout() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ payment: 'COD' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState(false);
  if (!items.length && !placed) return <Navigate to="/cart" replace />;

  const input = (key, label, message) => (
    <label key={key}>{label}
      <input value={form[key] || ''} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
      {errors[key] && <small role="alert">{message}</small>}
    </label>
  );

  async function submit(e) {
    e.preventDefault();
    const bad = {};
    const shipping = {};
    fields.forEach(([key, , rule]) => {
      shipping[key] = (form[key] || '').trim();
      if (!rule.test(shipping[key])) bad[key] = true;
    });
    const upiId = (form.upiId || '').trim();
    if (form.payment === 'UPI' && !/^[\w.-]+@\w+$/.test(upiId)) bad.upiId = true;
    setErrors(bad);
    if (Object.keys(bad).length) return;

    setBusy(true);
    try {
      const order = await api('/orders', {
        method: 'POST',
        body: JSON.stringify({ shipping, payment: form.payment, upiId, items: items.map((i) => ({ productId: i._id, qty: i.qty })) }),
      });
      localStorage.setItem('soon-address', `${shipping.address}, ${shipping.city}`);
      const past = JSON.parse(localStorage.getItem('soon-orders') || '[]');
      localStorage.setItem('soon-orders', JSON.stringify([order._id, ...past].slice(0, 5)));
      setPlaced(true);
      clear();
      navigate(`/order/${order._id}`, { replace: true });
    } catch (err) {
      setErrors({ server: err.message });
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="checkout">
      <h1>Checkout</h1>
      {fields.map(([key, label, , message]) => input(key, label, message))}
      <fieldset>
        <legend>Payment</legend>
        {[['COD', 'Cash on delivery'], ['UPI', 'UPI (demo, no money is charged)']].map(([value, label]) => (
          <label key={value}>
            <input type="radio" checked={form.payment === value} onChange={() => setForm({ ...form, payment: value })} /> {label}
          </label>
        ))}
        {form.payment === 'UPI' && input('upiId', 'UPI ID', 'Enter a UPI ID like name@bank')}
      </fieldset>
      {errors.server && <p role="alert">{errors.server}</p>}
      <button className="primary" disabled={busy}>{busy ? 'Placing order…' : `Place order, ${money(total)}`}</button>
    </form>
  );
}
