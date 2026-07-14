import React, { useEffect, useState } from "react";

const FetchPost = ({ userId }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const featchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
        );

        const data = await response.json();

        setPosts(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    featchData();
  }, [userId]);

  return (
    <div
      className="bg-light text-dark p-4 rounded shadow-sm"
      style={{ maxHeight: "400px", overflowY: "auto" }}
    >
      <h4 className="text-center fw-bold mb-3">
        Posts for User ID: <span className="text-primary">{userId}</span>
      </h4>

      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : posts.length === 0 ? (
        <p className="text-muted text-center m-0">
          No posts found for this user.
        </p>
      ) : (
        /* 3. Hiển thị danh sách các bài viết khi đã tải xong */
        <div className="d-flex flex-column gap-3">
          {posts.map((post) => (
            <div key={post.id} className="card p-3 bg-white border-0 shadow-sm">
              <h5 className="text-capitalize fw-bold text-dark">
                {post.title}
              </h5>
              <p className="text-muted m-0 small">{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FetchPost;
