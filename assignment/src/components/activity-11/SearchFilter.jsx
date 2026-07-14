import React, { useState } from 'react';

const SearchFilter = () => {
  // Khởi tạo danh sách các mục cần tìm kiếm
  const itemList = [
    'React',
    'NodeJs',
    'MongoDB',
    'Express',
    'Angular',
    'VueJs'
  ];

  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = itemList.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <div className="d-flex align-items-center justify-content-center gap-2">
        <label className="fs-3 fw-normal" htmlFor="searchInput">Search:</label>
        <input
          id="searchInput"
          type="text"
          className="form-control form-control-sm rounded-1 border-secondary"
          style={{ maxWidth: '400px' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="text-center mt-2">
        {filteredItems.map((item, index) => (
          <div key={index} className="my-1">
            {item}
          </div>
        ))}
        
        {filteredItems.length === 0 && (
          <p className="fs-5 mt-3">No results found</p>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;