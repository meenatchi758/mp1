import React, { useState } from "react";
import "./components/Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-card">
      <h2>🔢 Counter App</h2>
      <p className="count-value">{count}</p>
      <div className="btn-group">
        <button onClick={() => setCount(count + 1)}>➕ Increase</button>
        <button onClick={() => setCount(count - 1)}>➖ Decrease</button>
        <button onClick={() => setCount(0)}>🔄 Reset</button>
      </div>
    </div>
  );
};

export default Counter;
