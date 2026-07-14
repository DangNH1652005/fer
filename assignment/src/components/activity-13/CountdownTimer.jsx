import React, { useEffect, useState } from 'react'

const CountdownTimer = () => {
  // 1. Quản lý 2 trạng thái: Số trong ô nhập và Số giây đếm ngược thực tế
  const [inputValue, setInputValue] = useState('10');
  const [timeRemaining, setTimeRemaining] = useState(10);

  // 2. Hàm xử lý khi nhấn nút "Set & Start"
  const handleStart = (e) => {
    e.preventDefault();
    const seconds = parseInt(inputValue, 10);
    // Kiểm tra nếu là số hợp lệ và lớn hơn 0 thì mới kích hoạt đếm ngược
    if (!isNaN(seconds) && seconds > 0) {
      setTimeRemaining(seconds);
    }
  };

  // 3. useEffect xử lý đếm ngược mỗi giây theo logic đề bài
  useEffect(() => {
    // Nếu thời gian chạm mốc 0 (hoặc nhỏ hơn) thì dừng, không tạo thêm bộ đếm nữa
    if (timeRemaining <= 0) {
      return;
    }

    // Thiết lập Interval chạy sau mỗi 1000ms (1 giây)
    const timerId = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 1);
    }, 1000);

    // Cleanup function: Xóa bộ đếm chạy ngầm khi unmount hoặc khi timeRemaining thay đổi
    return () => {
      clearInterval(timerId);
    };
  }, [timeRemaining]); // Chạy lại hiệu ứng này mỗi khi timeRemaining cập nhật

  return (
    <div className="d-flex justify-content-center align-items-center">
      {/* Khối hộp màu tối quen thuộc */}
      <div 
        className="p-5 rounded text-white" 
        style={{ backgroundColor: '#282c34', width: '450px' }}
      >
        <h3 className="text-center mb-4 fw-bold">Countdown Timer</h3>

        {/* Form nhập dữ liệu đầu vào */}
        <form onSubmit={handleStart} className="d-flex gap-2 mb-4">
          <input 
            type="number" 
            className="form-control" 
            placeholder="Enter seconds..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            min="1"
          />
          <button type="submit" className="btn btn-primary text-nowrap">
            Set & Start
          </button>
        </form>

        {/* Khung hiển thị kết quả đếm ngược */}
        <div className="bg-light text-dark p-4 rounded shadow-sm text-center">
          {timeRemaining > 0 ? (
            <h2 className="display-6 fw-bold text-danger m-0">
              Time Remaining: {timeRemaining}
            </h2>
          ) : (
            <h2 className="display-6 fw-bold text-success m-0">
              🎉 Time's up!
            </h2>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountdownTimer