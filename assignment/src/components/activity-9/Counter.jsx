import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container mt-3">
      <div className="card p-3 text-center" style={{ width: "18rem" }}>
        <h2>Counter</h2>

        <h3 className="my-3">{count}</h3>

        <div className="d-flex justify-content-between">
          <button
            className="btn btn-danger"
            onClick={() => setCount(count - 1)}
          >
            -
          </button>

          <button
            className="btn btn-success"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
