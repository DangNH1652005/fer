import React, { useState } from 'react'

const DragAndDropList = () => {
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']);
  const [draggingItem, setDraggingItem] = useState(null);

  // Sự kiện khi bắt đầu kéo một phần tử
  const handleDragStart = (index) => {
    setDraggingItem(index);
  };

  // Sự kiện xảy ra khi phần tử đang kéo đi qua (hover) lên một phần tử khác
  const handleDragOver = (e, targetIndex) => {
    e.preventDefault(); 
    
    // Nếu kéo qua chính nó hoặc chưa có phần tử nào được kéo thì bỏ qua
    if (draggingItem === null || draggingItem === targetIndex) {
        return;
    }

    // Thực hiện hoán đổi vị trí bằng phương thức splice trong mảng tạm thời
    const updatedItems = [...items];
    const [movedItem] = updatedItems.splice(draggingItem, 1); // Xóa phần tử ở vị trí cũ
    updatedItems.splice(targetIndex, 0, movedItem);           // Chèn phần tử đó vào vị trí mới

    // Cập nhật lại vị trí index hiện tại của phần tử đang kéo và mảng items
    setDraggingItem(targetIndex);
    setItems(updatedItems);
  };

  // Sự kiện khi người dùng buông chuột (kết thúc hành động kéo thả)
  const handleDragEnd = () => {
    setDraggingItem(null); // Reset trạng thái về null
  };

  return (
    <div className="d-flex justify-content-center align-items-center">
      {/* Khối hộp màu tối bao ngoài */}
      <div 
        className="p-5 rounded text-white text-center" 
        style={{ backgroundColor: '#282c34', minWidth: '350px' }}
      >
        <h3 className="mb-4 fw-bold">Drag & Drop List</h3>

        {/* Danh sách các phần tử */}
        <ul className="list-unstyled m-0 d-flex flex-column gap-2">
          {items.map((item, index) => (
            <li
              key={item}
              draggable // Thuộc tính bắt buộc của HTML5 để cho phép kéo thẻ li này
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`p-3 rounded border text-start fs-4 shadow-sm user-select-none`}
              style={{
                cursor: 'grab',
                backgroundColor: draggingItem === index ? '#495057' : '#343a40', // Đổi màu khi đang được kéo
                opacity: draggingItem === index ? 0.5 : 1, // Làm mờ phần tử đang được kéo đi
                transition: 'transform 0.1s ease'
              }}
            >
              {/* Thêm ký hiệu chấm tròn hoặc icon dải gạch bên cạnh chữ */}
              <span className="me-3 text-muted">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DragAndDropList