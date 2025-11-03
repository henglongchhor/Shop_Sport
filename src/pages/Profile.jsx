import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: user?.password || "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [alert, setAlert] = useState({ message: "", type: "" }); // modal alert

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await updateProfile(form.name, form.email, form.password);
      setAlert({ message: "✅ Profile updated successfully!", type: "success" });

      // Hide alert after 3 seconds
      setTimeout(() => setAlert({ message: "", type: "" }), 3000);
    } catch (error) {
      console.error(error);
      setAlert({ message: "❌ Failed to update profile!", type: "error" });
      setTimeout(() => setAlert({ message: "", type: "" }), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center p-6 relative">
      {/* ALERT MODAL */}
      {alert.message && (
        <div
          className={`absolute top-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg text-white font-medium ${
            alert.type === "success" ? "bg-pink-500" : "bg-red-500"
          } animate-fade-in z-50`}
        >
          {alert.message}
        </div>
      )}

      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden w-full max-w-5xl grid md:grid-cols-2 border border-indigo-100">
        {/* LEFT SIDE — User Info */}
        <div className="bg-gradient-to-br from-indigo-900 to-blue-800 text-white flex flex-col items-center justify-center p-10">
          <img
            src={user?.profileImage || "https://img.freepik.com/free-photo/portrait-young-smiling-man_171337-11976.jpg?semt=ais_hybrid&w=740&q=80"}
            alt="User Avatar"
            className="w-32 h-32 rounded-full border-4 border-white shadow-lg mb-6"
          />
          <h2 className="text-2xl font-bold text-pink-300 mb-2">User Name : {user?.name || "User Name"}</h2>
          <p className="mt-2 text-indigo-100">Email : {user?.email || "user@email.com"}</p>

          <div className="mt-6 space-y-2 text-sm text-indigo-100">
            <p>📅 Member since: <span className="font-medium">2025</span></p>
          </div>

          <button
            onClick={logout}
            className="mt-8 px-6 py-2 bg-pink-500 text-white font-semibold rounded-lg shadow-lg hover:bg-pink-600 transition-all duration-300 transform hover:-translate-y-1"
          >
            Logout
          </button>
        </div>

        {/* RIGHT SIDE — Edit Form */}
        <div className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👤</span>
            </div>
            <h1 className="text-3xl font-bold text-indigo-900 mb-2">
              Edit Profile
            </h1>
            <p className="text-blue-800">Update your personal information</p>
          </div>

          <form onSubmit={handleUpdate} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-indigo-900 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full p-3 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-300"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-indigo-900 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full p-3 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-300"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <label className="block text-sm font-semibold text-indigo-900 mb-2">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter new password"
                className="w-full p-3 border border-indigo-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors duration-300 pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-indigo-600 hover:text-pink-500 transition-colors duration-300 p-1"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {/* Update Button */}
            <button
              type="submit"
              className="w-full bg-pink-500 text-white py-3 rounded-xl font-semibold hover:bg-pink-600 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
            >
              Update Profile
            </button>
          </form>
        </div>
      </div>

      {/* Tailwind animation */}
      <style>
        {`
          @keyframes fade-in {
            0% { opacity: 0; transform: translateY(-10px);}
            100% { opacity: 1; transform: translateY(0);}
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease forwards;
          }
        `}
      </style>
    </div>
  );
}