import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Notifications from "./pages/Notifications";
import Search from "./pages/Search";
import Feed from "./pages/Feed";
import PostCreation from "./pages/PostCreation";
import PostDetail from "./pages/PostDetail";

function App() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.href = "/";
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-900 text-white">
        {/* Navbar */}
        {token && (
          <nav className="bg-gray-800 p-4 flex justify-between items-center">
            <div className="flex gap-4">
              <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link>
              <Link to="/search" className="hover:text-blue-400">Explore</Link>
              <Link to="/notifications" className="hover:text-blue-400">Notifications</Link>
              <Link to={`/profile/${localStorage.getItem("username")}`} className="hover:text-blue-400">Profile</Link>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded"
            >
              Logout
            </button>
          </nav>
        )}

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/create-post" element={<PostCreation />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
