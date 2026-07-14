import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div
        className="text-center p-5 rounded"
        style={{
          backgroundColor: "#282c34",
          color: "white",
          minWidth: "300px",
        }}
      >
        <button className="btn btn-light btn-lg mb-4" onClick={handleIncrement}>
          Increment
        </button>

        <h2 className="display-6 m-0">Count: {count}</h2>
      </div>
    </div>
  );
};

export default Counter;
