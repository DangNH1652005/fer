import React, { useEffect, useState } from "react";

const WindowSize = () => {
  // 1. Khởi tạo state lưu kích thước hiện tại của cửa sổ trình duyệt
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // 2. useEffect để đăng ký và hủy đăng ký sự kiện resize
  useEffect(() => {
    // Hàm cập nhật lại state khi kích thước cửa sổ thay đổi
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Lắng nghe sự kiện 'resize' khi component được gắn vào DOM (Mounting)
    window.addEventListener("resize", handleResize);

    // Cleanup function: Hủy lắng nghe sự kiện khi component bị gỡ bỏ (Unmounting)
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Mảng phụ thuộc rỗng [] đảm bảo effect này chỉ chạy DUY NHẤT MỘT LẦN khi mount

  return (
    <div className="d-flex justify-content-center align-items-center">
      {/* Khối hộp màu tối quen thuộc */}
      <div
        className="p-5 rounded text-white text-center shadow-lg"
        style={{ backgroundColor: "#282c34", minWidth: "400px" }}
      >
        <h3 className="mb-4 fw-bold">Window Resize Listener</h3>

        {/* Khung hiển thị thông số kích thước */}
        <div className="bg-light text-dark p-4 rounded shadow-sm">
          <p className="text-muted small mb-1 uppercase text-tracking">
            Current Resolution
          </p>
          <h2 className="display-6 fw-bold m-0 text-primary">
            {windowSize.width} <span className="text-muted fs-4">x</span>{" "}
            {windowSize.height}
          </h2>
          <p className="text-muted small m-0 mt-2">
            Try resizing your browser window to see it change!
          </p>
        </div>
      </div>
    </div>
  );
};

export default WindowSize;
