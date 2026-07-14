import React, { useState } from "react";
import FetchPost from "./FetchPost";

const PostsList = () => {
  const [userId, setUserId] = useState(1);

  return (
    <div className="d-flex justify-content-center align-items-center">
      {/* Khối hộp màu tối bao ngoài theo đúng style các bài trước */}
      <div
        className="p-5 rounded text-white"
        style={{ backgroundColor: "#282c34", width: "600px" }}
      >
        <div className="mb-4 d-flex align-items-center justify-content-between bg-dark p-3 rounded">
          <span className="fs-5">Select User Profile:</span>
          <div className="btn-group">
            {[1, 2, 3, 4].map((id) => (
              <button
                key={id}
                className={`btn btn-sm ${userId === id ? "btn-primary" : "btn-outline-light"}`}
                onClick={() => setUserId(id)} // Đổi state userId khi click
              >
                User {id}
              </button>
            ))}
          </div>
        </div>

        <FetchPost userId={userId} />
      </div>
    </div>
  );
};

export default PostsList;
