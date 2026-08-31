import { createContext, useReducer } from "react";

const CounterContext = createContext();

function counterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        count: state.count + 1
      };

    case "DECREMENT":
      return {
        count: state.count - 1
      };

    case "RESET":
      return {
        count: 0
      };

    default:
      return state;
  }
}

function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(
    counterReducer,
    { count: 0 }
  );

  return (
    <CounterContext.Provider value={{ state, dispatch }}>
      {children}
    </CounterContext.Provider>
  );
}

export { CounterContext, CounterProvider };