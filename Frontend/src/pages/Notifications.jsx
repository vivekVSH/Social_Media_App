import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Notifications() {
  const token = localStorage.getItem("token");
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    const fetchNotifications = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/notifications/`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setNotifications(res.data);
      } catch (err) {
        console.log(err);
        alert("Failed to load notifications");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [token]);

  if (loading) return <p className="text-gray-400 text-center mt-10">Loading notifications...</p>;
  if (notifications.length === 0)
    return <p className="text-gray-400 text-center mt-10">No notifications yet.</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center py-8 px-4">
      <div className="w-full max-w-2xl flex flex-col gap-4">
        <h1 className="text-2xl font-bold mb-4 text-center">Notifications</h1>

        {notifications.map((notif) => (
          <div
            key={notif.id}
            className="bg-gray-800 p-4 rounded shadow-md flex flex-col gap-2"
          >
            {notif.type === "like" && (
              <p>
                <Link
                  to={`/profile/${notif.actor.username}`}
                  className="font-semibold text-blue-400 hover:text-blue-600"
                >
                  {notif.actor.username}
                </Link>{" "}
                liked your post{" "}
                <Link
                  to={`/post/${notif.post.id}`}
                  className="font-semibold text-gray-200 hover:text-gray-400"
                >
                  "{notif.post.content.slice(0, 30)}..."
                </Link>
              </p>
            )}

            {notif.type === "comment" && (
              <p>
                <Link
                  to={`/profile/${notif.actor.username}`}
                  className="font-semibold text-blue-400 hover:text-blue-600"
                >
                  {notif.actor.username}
                </Link>{" "}
                commented on your post{" "}
                <Link
                  to={`/post/${notif.post.id}`}
                  className="font-semibold text-gray-200 hover:text-gray-400"
                >
                  "{notif.post.content.slice(0, 30)}..."
                </Link>
                : "{notif.comment.text}"
              </p>
            )}

            {notif.type === "follow" && (
              <p>
                <Link
                  to={`/profile/${notif.actor.username}`}
                  className="font-semibold text-blue-400 hover:text-blue-600"
                >
                  {notif.actor.username}
                </Link>{" "}
                started following you
              </p>
            )}

            <p className="text-gray-500 text-sm">{new Date(notif.timestamp).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
