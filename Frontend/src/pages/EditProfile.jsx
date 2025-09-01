import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditProfile() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/accounts/me/`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setUsername(res.data.username);
        setBio(res.data.bio || "");
        setProfilePicture(res.data.profile_picture || null);
      } catch (err) {
        console.log(err);
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, navigate]);

  const handleProfilePictureChange = (e) => {
    if (e.target.files[0]) {
      setProfilePicture(e.target.files[0]);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("bio", bio);
      if (profilePicture instanceof File) {
        formData.append("profile_picture", profilePicture);
      }

      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/accounts/me/`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Profile updated successfully!");
      navigate(`/profile/${username}`);
    } catch (err) {
      console.log(err);
      alert("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-gray-400 text-center mt-10">Loading profile...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center py-8 px-4">
      <div className="w-full max-w-lg bg-gray-800 p-6 rounded shadow-md flex flex-col gap-6">
        <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          {/* Profile Picture */}
          <div className="flex flex-col items-center gap-2">
            <img
              src={
                profilePicture instanceof File
                  ? URL.createObjectURL(profilePicture)
                  : profilePicture || "/default-avatar.png"
              }
              alt="Profile"
              className="w-24 h-24 rounded-full border border-gray-600 object-cover"
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleProfilePictureChange}
              className="text-sm text-gray-300"
            />
          </div>

          {/* Username */}
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-2 rounded border border-gray-600 bg-gray-900 text-white"
            required
          />

          {/* Bio */}
          <textarea
            placeholder="Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="p-2 rounded border border-gray-600 bg-gray-900 text-white resize-none"
          />

          {/* Save Button */}
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
