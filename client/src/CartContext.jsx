import { createContext, useContext, useEffect, useState } from 'react';

const Cart = createContext();
export const useCart = () => useContext(Cart);

function load() {
  try { return JSON.parse(localStorage.getItem('soon-cart-v2')) || []; } catch { return []; }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);
  useEffect(() => { localStorage.setItem('soon-cart-v2', JSON.stringify(items)); }, [items]);

  const add = (p, qty = 1) => setItems((list) =>
    list.some((i) => i._id === p._id)
      ? list.map((i) => (i._id === p._id ? { ...i, qty: Math.min(10, i.qty + qty) } : i))
      : [...list, { _id: p._id, name: p.name, price: p.price, image: p.images[0], qty }]);
  const setQty = (id, qty) => setItems((list) =>
    list.map((i) => (i._id === id ? { ...i, qty: Math.max(1, Math.min(10, qty)) } : i)));
  const remove = (id) => setItems((list) => list.filter((i) => i._id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  return <Cart.Provider value={{ items, add, setQty, remove, clear, count, total }}>{children}</Cart.Provider>;
}
