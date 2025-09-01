import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function SearchUsers() {
  const token = localStorage.getItem("token");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingFollowId, setUpdatingFollowId] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/search/?q=${query}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResults(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to search users");
    } finally {
      setLoading(false);
    }
  };

  const handleFollowToggle = async (username) => {
    setUpdatingFollowId(username);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/users/${username}/follow/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResults((prev) =>
        prev.map((user) =>
          user.username === username
            ? { ...user, is_following: res.data.is_following }
            : user
        )
      );
    } catch (err) {
      console.log(err);
      alert("Failed to update follow status");
    } finally {
      setUpdatingFollowId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center py-8 px-4">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-center">Search Users</h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            placeholder="Search by username..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 p-2 rounded border border-gray-600 bg-gray-800 text-white"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-semibold"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {/* Results */}
        {results.length === 0 && !loading && (
          <p className="text-gray-400 text-center">No users found.</p>
        )}

        <div className="flex flex-col gap-4">
          {results.map((user) => (
            <div
              key={user.username}
              className="bg-gray-800 p-4 rounded shadow-md flex justify-between items-center"
            >
              <Link to={`/profile/${user.username}`} className="flex items-center gap-4">
                <img
                  src={user.profile_picture || "/default-avatar.png"}
                  alt="Profile"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <span className="font-semibold">{user.username}</span>
              </Link>
              <button
                onClick={() => handleFollowToggle(user.username)}
                disabled={updatingFollowId === user.username}
                className={`px-4 py-2 rounded font-semibold ${
                  user.is_following ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {updatingFollowId === user.username
                  ? "Updating..."
                  : user.is_following
                  ? "Unfollow"
                  : "Follow"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
