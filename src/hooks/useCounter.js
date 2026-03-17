import { useState } from 'react';

export function useCounter(initialValue = 0, { min = 0, max = Infinity } = {}) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((prev) => (prev < max ? prev + 1 : prev));
  const decrement = () => setCount((prev) => (prev > min ? prev - 1 : prev));
  const reset = () => setCount(initialValue);

  return {
    count,
    increment,
    decrement,
    reset,
    isAtMin: count <= min,
    isAtMax: count >= max,
  };
}
