import { useEffect, useState } from 'react';

const CART_KEY = 'cart';

// Считает общее количество товаров в корзине из localStorage.
function readCartCount() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return 0;

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return 0;

    return parsed.reduce((sum, item) => sum + (Number(item?.quantity) || 1), 0);
  } catch (error) {
    return 0;
  }
}

export function useCartCount() {
  const [count, setCount] = useState(readCartCount);

  useEffect(() => {
    const sync = () => setCount(readCartCount());

    window.addEventListener('storage', sync);
    window.addEventListener('cart-updated', sync);

    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('cart-updated', sync);
    };
  }, []);

  return count;
}
