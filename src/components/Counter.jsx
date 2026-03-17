import { useCounter } from '../hooks/useCounter';
import './Counter.css';

export function Counter() {
  const { count, increment, decrement, reset, isAtMin, isAtMax } = useCounter(
    0,
    { min: 0, max: 20 },
  );

  return (
    <div className="counter">
      <h1>Counter</h1>
      <p className="count">{count}</p>
      <div className="buttons">
        <button onClick={decrement} disabled={isAtMin}>
          -
        </button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment} disabled={isAtMax}>
          +
        </button>
      </div>
    </div>
  );
}
