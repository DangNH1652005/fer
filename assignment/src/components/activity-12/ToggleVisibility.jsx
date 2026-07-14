import React, { useState } from "react";

const ToggleVisibility = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div
        className="text-center p-5 rounded"
        style={{
          backgroundColor: "#282c34",
          color: "white",
          minWidth: "350px",
        }}
      >
        <button className="btn btn-light btn-lg mb-4" onClick={handleToggle}>
          {isVisible ? "Hide" : "Show"}
        </button>

        {isVisible && <h2 className="display-6 m-0 ready-fade">Toggle me!</h2>}
      </div>
    </div>
  );
};

export default ToggleVisibility;
