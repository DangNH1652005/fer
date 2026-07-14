import React, { useState } from 'react'

const ColorSwitcher = () => {
 const [selectedColor, setSelectedColor] = useState('');

  const colors = [
    { name: 'Red', value: 'red' },
    { name: 'Blue', value: 'blue' },
    { name: 'Green', value: 'green' },
    { name: 'Yellow', value: 'yellow' }
  ];

  return (
    <div className="d-flex justify-content-center align-items-center">
      <div 
        className="text-center p-5 rounded d-flex flex-column align-items-center gap-4" 
        style={{ backgroundColor: '#282c34', minWidth: '350px' }}
      >
        <select 
          className="form-select text-center fs-5"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          style={{ maxWidth: '200px' }}
        >
          <option value="">Select a color</option>
          {colors.map((color) => (
            <option key={color.value} value={color.value}>
              {color.name}
            </option>
          ))}
        </select>

        <div 
          className="rounded shadow-sm transition-all"
          style={{ 
            width: '150px', 
            height: '150px', 
            backgroundColor: selectedColor || 'transparent',
            border: selectedColor ? 'none' : '2px dashed #6c757d' // Hiện viền nét đứt khi chưa chọn màu
          }}
        />
      </div>
    </div>
  );
}

export default ColorSwitcher