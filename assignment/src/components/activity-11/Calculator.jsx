import React, { useState } from "react";

const Calculator = () => {
  const [first, setFirst] = useState("5");
  const [second, setSecond] = useState("4");
  const [operator, setOperator] = useState("+");
  const [result, setResult] = useState("9");

  const handleCompute = (e) => {
    e.preventDefault();
    const num1 = parseFloat(first);
    const num2 = parseFloat(second);

    if (isNaN(num1) || isNaN(num2)) {
      setResult("Error (Invalid Input)");
      return;
    }

    let res = 0;
    switch (operator) {
      case "+":
        res = num1 + num2;
        break;
      case "-":
        res = num1 - num2;
        break;
      case "*":
        res = num1 * num2;
        break;
      case "/":
        if (num2 === 0) {
          setResult("Error (Div by 0)");
          return;
        }
        res = num1 / num2;
        break;
      default:
        res = 0;
    }
    setResult(res.toString());
  };

  return (
    <div className="container">
      <form
        onSubmit={handleCompute}
        className="mx-auto"
        style={{ maxWidth: "400px" }}
      >
        <div className="row mb-2 align-items-center">
          <label className="col-4 text-end pe-3 text-secondary">First:</label>
          <div className="col-8">
            <input
              type="number"
              className="form-control form-control-sm rounded-0 border-secondary-subtle"
              value={first}
              onChange={(e) => setFirst(e.target.value)}
            />
          </div>
        </div>

        <div className="row mb-2 align-items-center">
          <label className="col-4 text-end pe-3 text-secondary">Second:</label>
          <div className="col-8">
            <input
              type="number"
              className="form-control form-control-sm rounded-0 border-secondary-subtle"
              value={second}
              onChange={(e) => setSecond(e.target.value)}
            />
          </div>
        </div>

        <div className="row mb-2 align-items-center">
          <label className="col-4 text-end pe-3 text-secondary">Operator</label>
          <div className="col-8">
            <select
              className="form-select form-select-sm rounded-0 border-secondary-subtle d-inline-block w-auto"
              value={operator}
              onChange={(e) => setOperator(e.target.value)}
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">*</option>
              <option value="/">/</option>
            </select>
          </div>
        </div>

        <div className="row mb-2">
          <div className="col-4"></div>
          <div className="col-8">
            <button type="submit">Compute</button>
          </div>
        </div>

        <div className="row mb-2 align-items-center">
          <label className="col-4 text-end pe-3 text-secondary">Result:</label>
          <div className="col-8">
            <input
              type="text"
              className="form-control form-control-sm rounded-0 border-secondary-subtle"
              value={result}
              readOnly
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default Calculator;
