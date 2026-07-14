import React from "react";
import TodoApp from "./TodoApp";
import Calculator from "./Calculator";
import SearchFilter from "./SearchFilter";

const Assign11 = () => {
  return (
    <div className="container">
      <div className="row mb-2">
        <p>
          1. Create a to-do list application with add and delete functionality
        </p>
        <TodoApp />
      </div>
      <div className="row mb-2">
        <p>
          2. Create a calculator that can perform basic arithmetic operations
          (addition, subtraction, multiplication, and division)
        </p>
        <Calculator />
      </div>
      <div className="row mb-2">
        <p>3. Build Search filter in React</p>
        <SearchFilter />
      </div>
    </div>
  );
};

export default Assign11;
