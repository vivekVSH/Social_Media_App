import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  if (!token) return null; // hide navbar when not logged in

  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center">
      <div className="flex gap-4">
        <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link>
        <Link to="/search" className="hover:text-blue-400">Explore</Link>
        <Link to="/notifications" className="hover:text-blue-400">Notifications</Link>
        <Link to={`/profile/${username}`} className="hover:text-blue-400">Profile</Link>
        <Link to="/create-post" className="hover:text-green-400 font-semibold">+ Post</Link>
      </div>
      <button
        onClick={handleLogout}
        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;
