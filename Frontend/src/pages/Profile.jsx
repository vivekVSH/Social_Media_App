import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";

function Profile() {
  const { username } = useParams();
  const [userInfo, setUserInfo] = useState(null);
  const [userPosts, setUserPosts] = useState([]);

  useEffect(() => {
    // Fetch user profile
    fetch(`http://127.0.0.1:8000/api/profile/${username}/`, {
      headers: { Authorization: `Token ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setUserInfo(data));

    // Fetch user posts
    fetch(`http://127.0.0.1:8000/api/posts/?author=${username}`, {
      headers: { Authorization: `Token ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setUserPosts(data));
  }, [username]);

  if (!userInfo) return <p className="text-center mt-10">Loading profile...</p>;

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Profile Info */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg mb-6">
        <h2 className="text-2xl font-bold mb-2">{userInfo.username}</h2>
        <p className="text-gray-300 mb-2">{userInfo.email}</p>
        <p className="text-gray-400 text-sm">Joined: {new Date(userInfo.date_joined).toLocaleDateString()}</p>
      </div>

      {/* User Posts */}
      <h3 className="text-xl font-semibold mb-4">Posts by {username}</h3>
      {userPosts.length > 0 ? (
        userPosts.map((post) => <PostCard key={post.id} post={post} />)
      ) : (
        <p className="text-gray-400">No posts yet.</p>
      )}
    </div>
  );
}

export default Profile;
