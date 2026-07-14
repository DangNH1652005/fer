import React, { useState } from 'react'

const TodoApp = () => {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);

  const handleAdd = () => {

    setItems([...items, input]);
    setInput("");
  };

  const handleDelete = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  return (
    <div className="container mt-5 text-center">

      <div className="d-flex justify-content-center mb-4">
        <input
          className="form-control w-50 me-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter item..."
        />

        <button className="btn btn-secondary" onClick={handleAdd}>
          Add List
        </button>
      </div>

      <h2 className="mb-4">List of Items</h2>

      <ul className="list-group w-50 mx-auto">
        {items.map((item, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between"
          >
            {item}

            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp