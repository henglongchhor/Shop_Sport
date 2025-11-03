import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    try {
      const success = login(email, password); // Your login function
      if (success) {
        navigate("/"); // Go to Home
      } else {
        // If login returns false
        alert("❌ Wrong email or password!");
      }
    } catch (err) {
      // If login throws error
      alert("❌ Wrong email or password!");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-lg border border-indigo-100 p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🔐</span>
          </div>
          <h2 className="text-3xl font-bold text-indigo-900 mb-2">Welcome Back</h2>
          <p className="text-blue-800">Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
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

          <div>
            <label className="block text-sm font-semibold text-indigo-900 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-indigo-200 rounded-xl p-3 pr-12 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
                required
                aria-describedby="togglePassword"
              />

              <button
                id="togglePassword"
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 text-indigo-600 hover:text-pink-500 transition-colors"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.58 10.58A3 3 0 1113.42 13.42M9.88 5.16C11.28 4.58 12.84 4.25 14.5 4.25c4.97 0 8.5 4.75 8.5 7.75 0 1.02-.24 1.95-.66 2.76M3.97 8.35C4.66 6.72 7.32 4 12 4c1.22 0 2.34.17 3.36.48" />
                  </svg>
                ) : (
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
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-blue-800">
          Don't have an account?{" "}
          <Link to="/register" className="text-pink-500 font-semibold hover:text-pink-600 transition-colors">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}