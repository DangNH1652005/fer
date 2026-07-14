import React, { useState } from "react";

const ControlledInput = () => {
  const [text, setText] = useState("");

  const handleInputChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div
        className="text-center p-5 rounded"
        style={{
          backgroundColor: "#282c34",
          color: "white",
          minWidth: "400px",
        }}
      >
        <input
          type="text"
          className="form-control mb-4 text-center fs-5"
          value={text}
          onChange={handleInputChange}
          placeholder="Type something..."
        />

        <h2 className="display-6 m-0 text-break">Input text: {text}</h2>
      </div>
    </div>
  );
};

export default ControlledInput;
