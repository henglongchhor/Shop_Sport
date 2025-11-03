import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState(""); // 👈 new name state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // toggle state
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState(""); // "success" or "error"

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (name && email && password) {
      // Store user data without logging in
      const userData = {
        name,
        email,
        password,
        createdAt: new Date().toISOString()
      };
      
      // Get existing users or initialize empty array
      const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      
      // Check if user already exists
      const userExists = existingUsers.some(user => user.email === email);
      if (userExists) {
        setModalMessage("⚠️ User with this email already exists!");
        setModalType("error");
        setShowModal(true);
        return;
      }
      
      // Add new user to the array
      existingUsers.push(userData);
      
      // Store updated users array in localStorage
      localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
      
      setModalMessage("✅ Registered successfully! Please log in with your credentials.");
      setModalType("success");
      setShowModal(true);
    } else {
      setModalMessage("⚠️ Please fill in all fields");
      setModalType("error");
      setShowModal(true);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    if (modalType === "success") {
      navigate("/"); // redirect to Login page only on success
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg border border-indigo-100 p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">👤</span>
          </div>
          <h2 className="text-3xl font-bold text-indigo-900 mb-2">Create Account</h2>
          <p className="text-blue-800">Join our sports community today</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-indigo-900 mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-indigo-200 rounded-xl p-3 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-indigo-900 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-indigo-200 rounded-xl p-3 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
              required
            />
          </div>

          {/* Password with toggle */}
          <div>
            <label className="block text-sm font-semibold text-indigo-900 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-indigo-200 rounded-xl p-3 pr-12 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
                required
                aria-describedby="toggleRegisterPassword"
              />

              <button
                id="toggleRegisterPassword"
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 text-indigo-600 hover:text-pink-500 transition-colors"
              >
                {showPassword ? (
                  // eye-off icon
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.58 10.58A3 3 0 1113.42 13.42M9.88 5.16C11.28 4.58 12.84 4.25 14.5 4.25c4.97 0 8.5 4.75 8.5 7.75 0 1.02-.24 1.95-.66 2.76M3.97 8.35C4.66 6.72 7.32 4 12 4c1.22 0 2.34.17 3.36.48" />
                  </svg>
                ) : (
                  // eye icon
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-500 text-white py-3 rounded-xl font-semibold hover:bg-pink-600 transition-colors duration-300 transform hover:-translate-y-1 shadow-lg"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-blue-800">
          Already have an account?{" "}
          <Link to="/login" className="text-pink-500 font-semibold hover:text-pink-600 transition-colors">
            Sign in now
          </Link>
        </p>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-blue-50 bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 transform animate-scaleIn">
            <div className="text-center">
              {/* Modal Icon */}
              <div className={`mx-auto flex items-center justify-center w-16 h-16 rounded-full ${
                modalType === "success" ? "bg-green-100" : "bg-yellow-100"
              } mb-4`}>
                {modalType === "success" ? (
                  <span className="text-2xl">✅</span>
                ) : (
                  <span className="text-2xl">⚠️</span>
                )}
              </div>
              
              {/* Modal Message */}
              <h3 className={`text-lg font-semibold mb-2 ${
                modalType === "success" ? "text-green-800" : "text-yellow-800"
              }`}>
                {modalType === "success" ? "Success!" : "Please Check"}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {modalMessage}
              </p>
              
              {/* Modal Button */}
              <button
                onClick={handleModalClose}
                className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-colors duration-300 ${
                  modalType === "success" 
                    ? "bg-green-500 hover:bg-green-600" 
                    : "bg-yellow-500 hover:bg-yellow-600"
                }`}
              >
                {modalType === "success" ? "Close" : "Try Again"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}