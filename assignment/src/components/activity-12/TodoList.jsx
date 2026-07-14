import React, { useState } from 'react'

const TodoList = () => {
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState(['Học lập trình .NET', 'Học lập trình Java']);

  const handleAddTodo = (e) => {
    e.preventDefault(); 
    if (inputValue.trim() === '') return; 

    setTodos([...todos, inputValue]);
    setInputValue('');
  };

  const handleDeleteTodo = (indexToDelete) => {
    const updatedTodos = todos.filter((_, index) => index !== indexToDelete);
    setTodos(updatedTodos);
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div 
        className="p-5 rounded w-70 text-white" 
        style={{ backgroundColor: '#282c34', minWidth: '750px' }}
      >
        <div className="row align-items-start g-4">
          
          <div className="col-md-6">
            <form onSubmit={handleAddTodo} className="d-flex gap-2">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Please input a Task"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button type="submit" className="btn btn-danger text-nowrap">
                Add Todo
              </button>
            </form>
          </div>

          <div className="col-md-6">
            <div className="bg-light text-dark p-4 rounded shadow-sm">
              <h4 className="text-center fw-bold mb-3 small-title">Todo List</h4>
              
              {todos.length === 0 ? (
                <p className="text-muted text-center m-0">No tasks left!</p>
              ) : (
                <ul className="list-unstyled m-0 d-flex flex-column gap-2">
                  {todos.map((todo, index) => (
                    <li 
                      key={index} 
                      className="d-flex justify-content-between align-items-center bg-white p-2 rounded border"
                    >
                      <span className="text-break pe-2">{todo}</span>
                      <button 
                        className="btn btn-danger btn-sm px-2 py-1"
                        onClick={() => handleDeleteTodo(index)}
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default TodoList