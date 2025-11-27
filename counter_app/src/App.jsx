//learning useReducerHook
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      throw new Error("Unknown action: " + action.type);
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>useReducer Counter</h1>

      <h2>{state.count}</h2>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={() => dispatch({ type: "increment" })}>
          Increment
        </button>

        <button onClick={() => dispatch({ type: "decrement" })}>
          Decrement
        </button>

        <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
      </div>
    </div>
  );
}

export default App;
