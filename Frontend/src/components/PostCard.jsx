function PostCard({ post }) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md mb-4">
      {/* Post Header */}
      <div className="flex items-center gap-2 mb-2">
        <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-white font-bold">
          {post.author?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold">{post.author}</p>
          <p className="text-gray-400 text-sm">
            {new Date(post.created_at).toLocaleString()}
          </p>
        </div>
      </div>

      {/* Post Content */}
      <p className="mb-3">{post.content}</p>

      {/* Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt="Post"
          className="w-full rounded-lg mb-3"
        />
      )}

      {/* Actions */}
      <div className="flex gap-4 text-gray-400 text-sm">
        <button className="hover:text-blue-400">👍 Like</button>
        <button className="hover:text-blue-400">💬 Comment</button>
        <button className="hover:text-blue-400">↗️ Share</button>
      </div>
    </div>
  );
}

export default PostCard;
