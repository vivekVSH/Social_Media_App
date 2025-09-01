import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function PostDetail() {
  const { postId } = useParams();
  const token = localStorage.getItem("token");

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState("");
  const [addingComment, setAddingComment] = useState(false);
  const [updatingLike, setUpdatingLike] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/posts/${postId}/`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setPost(res.data);
      } catch (err) {
        console.log(err);
        alert("Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId, token]);

  const handleLikeToggle = async () => {
    setUpdatingLike(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/posts/${postId}/like/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPost((prev) => ({
        ...prev,
        likes_count: res.data.likes_count,
        is_liked: res.data.is_liked,
      }));
    } catch (err) {
      console.log(err);
      alert("Failed to update like");
    } finally {
      setUpdatingLike(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setAddingComment(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/posts/${postId}/comment/`,
        { content: comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPost((prev) => ({
        ...prev,
        comments: [...prev.comments, res.data],
        comments_count: prev.comments_count + 1,
      }));
      setComment("");
    } catch (err) {
      console.log(err);
      alert("Failed to add comment");
    } finally {
      setAddingComment(false);
    }
  };

  if (loading) return <p className="text-gray-400 text-center mt-10">Loading post...</p>;
  if (!post) return <p className="text-gray-400 text-center mt-10">Post not found.</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center py-8 px-4">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        {/* Post content */}
        <div className="bg-gray-800 p-4 rounded shadow-md flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <img
              src={post.user.profile_picture || "/default-avatar.png"}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="font-semibold">{post.user.username}</span>
          </div>
          <p>{post.content}</p>
          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="w-full max-h-64 object-cover rounded mt-2"
            />
          )}
          <div className="flex items-center gap-4 mt-2">
            <button
              onClick={handleLikeToggle}
              disabled={updatingLike}
              className={`font-semibold ${
                post.is_liked ? "text-red-500" : "text-blue-400 hover:text-blue-600"
              }`}
            >
              {updatingLike
                ? "Updating..."
                : post.is_liked
                ? `Liked (${post.likes_count})`
                : `Like (${post.likes_count})`}
            </button>
            <span className="text-gray-400">Comments: {post.comments_count}</span>
          </div>
        </div>

        {/* Add Comment */}
        <form onSubmit={handleAddComment} className="flex flex-col gap-2">
          <textarea
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="p-2 rounded bg-gray-700 text-white resize-none min-h-[60px]"
          />
          <button
            type="submit"
            disabled={addingComment}
            className="bg-blue-600 hover:bg-blue-700 font-semibold px-4 py-2 rounded"
          >
            {addingComment ? "Posting..." : "Add Comment"}
          </button>
        </form>

        {/* Comments List */}
        <div className="flex flex-col gap-3">
          {post.comments.map((c) => (
            <div key={c.id} className="bg-gray-800 p-3 rounded flex flex-col gap-1">
              <span className="font-semibold">{c.user.username}</span>
              <p className="text-gray-300">{c.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
