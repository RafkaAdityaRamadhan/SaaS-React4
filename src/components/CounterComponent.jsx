import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

function CounterComponent() {
  const { state, dispatch } = useContext(CounterContext);

  function increment() {
    dispatch({ type: "INCREMENT" });
  }

  function decrement() {
    dispatch({ type: "DECREMENT" });
  }

  function reset() {
    dispatch({ type: "RESET" });
  }

  return (
    <div className="card">
      <div className="card-header">
        <div className="icon">⚡</div>

        <div>
          <p className="label">USE REDUCER</p>
          <h2>Smart Counter</h2>
        </div>
      </div>

      <div className="counter-content">
        <button className="counter-btn" onClick={decrement}>
          −
        </button>

        <div className="counter-number">
          <span>COUNT</span>
          <h1>{state.count}</h1>
        </div>

        <button className="counter-btn" onClick={increment}>
          +
        </button>
      </div>

      <button className="reset-btn" onClick={reset}>
        ↻ Reset Counter
      </button>
    </div>
  );
}

export default CounterComponent;