import { useEffect, useState } from 'react';

const PRODUCTS_URL = 'https://fakestoreapi.com/products';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function fetchProducts() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(PRODUCTS_URL, { signal: controller.signal });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const data = await res.json();
        if (active) setProducts(data);
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (active) setError(err.message || 'Something went wrong');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProducts();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { products, loading, error };
}
