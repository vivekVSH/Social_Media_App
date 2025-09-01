import { useState } from "react";

function Dashboard({ posts }) {
  const token = localStorage.getItem("token");
  const [allPosts, setAllPosts] = useState(posts);

  const handleLike = async (postId) => {
    const response = await fetch(`http://127.0.0.1:8000/api/posts/${postId}/like/`, {
      method: "POST",
      headers: {
        Authorization: `Token ${token}`,
      },
    });
    const data = await response.json();
    setAllPosts(allPosts.map(p => 
      p.id === postId ? { ...p, likes: data.likes } : p
    ));
  };

  const handleComment = async (postId, commentText) => {
    const response = await fetch(`http://127.0.0.1:8000/api/posts/${postId}/comment/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({ content: commentText }),
    });
    const data = await response.json();
    setAllPosts(allPosts.map(p =>
      p.id === postId ? { ...p, comments: [...p.comments, data] } : p
    ));
  };

  return (
    <div className="p-6 space-y-6">
      {allPosts.map((post) => (
        <div key={post.id} className="bg-gray-800 p-4 rounded">
          <h2 className="text-lg font-semibold">{post.title}</h2>
          <p className="text-gray-300">{post.content}</p>
          {post.image && (
            <img
              src={`http://127.0.0.1:8000${post.image}`}
              alt="Post"
              className="mt-2 rounded"
            />
          )}
          
          {/* Like Button */}
          <button
            onClick={() => handleLike(post.id)}
            className="text-blue-400 mt-2"
          >
            👍 {post.likes || 0}
          </button>

          {/* Comments */}
          <div className="mt-4">
            <h3 className="font-semibold">Comments</h3>
            <ul className="text-sm text-gray-300">
              {post.comments?.map((c) => (
                <li key={c.id}>
                  <b>{c.user}</b>: {c.content}
                </li>
              ))}
            </ul>
            <input
              type="text"
              placeholder="Write a comment..."
              className="w-full mt-2 p-1 rounded bg-gray-700 border border-gray-600"
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value.trim()) {
                  handleComment(post.id, e.target.value);
                  e.target.value = "";
                }
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
