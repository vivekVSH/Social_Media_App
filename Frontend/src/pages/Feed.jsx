import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        // Fetch current user info
        const resUser = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/accounts/me/`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setCurrentUser(resUser.data);

        // Fetch all posts
        const resPosts = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/posts/`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setPosts(resPosts.data);
      } catch (err) {
        console.log(err);
        alert("Failed to load feed");
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, [token]);

  const handleLike = async (postId) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/posts/${postId}/like/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update UI after like
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, likes_count: post.likes_count + 1 } : post
        )
      );
    } catch (err) {
      console.log(err);
      alert("Failed to like post");
    }
  };

  if (loading) return <p className="text-gray-400 text-center mt-10">Loading feed...</p>;
  if (posts.length === 0) return <p className="text-gray-400 text-center mt-10">No posts yet</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center py-8 px-4">
      <div className="w-full max-w-3xl flex flex-col gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-gray-800 p-4 rounded shadow-md flex flex-col gap-2"
          >
            {/* Post Header */}
            <div className="flex items-center gap-3">
              <Link to={`/profile/${post.user.username}`}>
                <img
                  src={post.user.profile_picture || "/default-avatar.png"}
                  alt="User"
                  className="w-10 h-10 rounded-full object-cover"
                />
              </Link>
              <Link
                to={`/profile/${post.user.username}`}
                className="font-semibold hover:text-blue-400"
              >
                {post.user.username}
              </Link>
            </div>

            {/* Post Content */}
            <p className="mt-2">{post.content}</p>
            {post.image && (
              <img
                src={post.image}
                alt="Post"
                className="w-full max-h-64 object-cover rounded mt-2"
              />
            )}

            {/* Post Actions */}
            <div className="flex items-center gap-4 text-gray-400 mt-2">
              <button
                onClick={() => handleLike(post.id)}
                className="hover:text-blue-400 font-semibold"
              >
                ❤️ {post.likes_count}
              </button>
              <Link
                to={`/post/${post.id}`}
                className="hover:text-blue-400 font-semibold"
              >
                💬 {post.comments_count} Comments
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
