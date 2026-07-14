import React, { useEffect, useState } from "react";

const ValidatedInput = () => {
  // 1. Khởi tạo trạng thái cho giá trị nhập và trạng thái hợp lệ
  const [value, setValue] = useState("");
  const [isValid, setIsValid] = useState(true);

  // Giả lập prop truyền vào: Hàm kiểm tra (Validation Function)
  // Yêu cầu: Chuỗi nhập vào không được rỗng và phải từ 5 ký tự trở lên
  const validationFunction = (text) => {
    if (text.length === 0) return true; // Bản mẫu: Chưa gõ gì thì coi như chưa lỗi (hoặc sửa thành false tùy ý bạn)
    return text.trim().length >= 5;
  };

  // Giả lập prop truyền vào: Câu thông báo lỗi
  const errorMessage = "Input must be at least 5 characters long!";

  // 2. Chạy hàm kiểm tra mỗi khi biến 'value' thay đổi (simulating componentDidUpdate)
  useEffect(() => {
    const checkValid = validationFunction(value);
    setIsValid(checkValid);
  }, [value]); // Đặt 'value' vào dependency array để theo dõi sát sao từng lượt gõ phím

  return (
    <div className="d-flex justify-content-center align-items-center">
      {/* Khối hộp màu tối bao ngoài */}
      <div
        className="p-5 rounded text-white text-center shadow-lg"
        style={{ backgroundColor: "#282c34", minWidth: "400px" }}
      >
        <h3 className="mb-4 fw-bold">Form Input Validation</h3>

        <div className="text-start">
          <label className="form-label text-light small mb-2">
            Username / Secret Code:
          </label>

          {/* Ô nhập liệu - Tự động thêm class 'is-invalid' của Bootstrap nếu isValid là false */}
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={`form-control form-control-lg ${isValid ? "" : "is-invalid"}`}
            placeholder="Type at least 5 chars..."
          />

          {/* Hiển thị thông báo lỗi bằng class 'invalid-feedback' chuẩn Bootstrap */}
          {!isValid && (
            <div className="invalid-feedback mt-2 fw-semibold">
              ⚠️ {errorMessage}
            </div>
          )}

          {/* Trạng thái thông báo thành công (bổ sung cho giao diện trực quan) */}
          {isValid && value.length >= 5 && (
            <div className="text-success small mt-2 fw-semibold">
              ✓ Looks good!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ValidatedInput;
