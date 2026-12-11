import { useEffect, useState } from 'react';

export const money = (n) => '₹' + n.toLocaleString('en-IN');

export async function api(path, options) {
  const res = await fetch('/api' + path, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Cannot reach the server');
  return data;
}

export function useFetch(path) {
  const [state, setState] = useState({});
  useEffect(() => {
    let live = true;
    api(path)
      .then((data) => live && setState({ path, data }))
      .catch((err) => live && setState({ path, error: err.message }));
    return () => { live = false; };
  }, [path]);
  return state.path === path ? state : { loading: true };
}
