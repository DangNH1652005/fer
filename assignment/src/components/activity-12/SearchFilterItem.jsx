import React, { useState } from 'react'

const SearchFilterItem = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const items = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Bootstrap',
    'Tailwind CSS',
    'Node.js',
    'SQL Server'
  ];

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div 
        className="p-5 rounded text-white" 
        style={{ backgroundColor: '#282c34', minWidth: '400px' }}
      >
        <h3 className="text-center mb-4 fw-bold">Search Filter</h3>

        <div className="mb-4">
          <input 
            type="text" 
            className="form-control form-control-lg" 
            placeholder="Type to search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="bg-light text-dark p-3 rounded" style={{ maxHeight: '250px', overflowY: 'auto' }}>
          {filteredItems.length === 0 ? (
            <p className="text-muted text-center m-0 py-2">No items found</p>
          ) : (
            <ul className="list-group list-group-flush m-0">
              {filteredItems.map((item, index) => (
                <li key={index} className="list-group-item bg-transparent py-2">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchFilterItem