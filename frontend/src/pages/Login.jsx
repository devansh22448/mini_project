import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const TEST_MODE = false;

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      let res;

      res = await api.post("/auth/login", { email, password });

      // 🔐 Store user session data
      const { accessToken, refreshToken, user } = res.data;
      if (accessToken) localStorage.setItem("accessToken", accessToken);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      if (user) localStorage.setItem("user", JSON.stringify(user));
      if (user?.id || user?._id) localStorage.setItem("userId", String(user.id || user._id));

      navigate("/home");
    } catch (err) {
      console.error("Login error:", err);
      alert("⚠️ Login failed, please check console for details.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-[#FFF7F0] to-[#F9EFE4]">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center items-center bg-gradient-to-b from-[#D9534F] to-[#C13C38] text-white p-10 rounded-b-3xl md:rounded-none shadow-lg">
        <h1 className="text-4xl font-extrabold mb-4 text-[#FFF7F0]">
          Welcome Back to{" "}
          <span className="text-white drop-shadow-md">AskIt</span>
        </h1>
        <p className="text-lg opacity-90 mb-6 text-center max-w-md text-[#FCEFEA]">
          Share knowledge, ask questions, and grow with the community.
        </p>
        <img
          src="/src/assets/askit.jpg"
          alt="AskIt Illustration"
          className="w-64 md:w-80 drop-shadow-2xl rounded-2xl"
        />
      </div>

      {/* Right Section (Login Form) */}
      <div className="flex-1 flex justify-center items-center p-10">
        <form
          onSubmit={handleLogin}
          className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-md space-y-6 border border-[#F0E0D8]"
        >
          <h2 className="text-3xl font-bold text-center text-[#2B2B2B]">
            Sign In
          </h2>
          <p className="text-center text-[#777]">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-[#D9534F] font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-[#333] mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-3 border border-[#E0D5C8] rounded-xl bg-[#F9F6F1] text-[#2B2B2B] focus:ring-2 focus:ring-[#D9534F] focus:outline-none transition"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-[#333] mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-3 border border-[#E0D5C8] rounded-xl bg-[#F9F6F1] text-[#2B2B2B] focus:ring-2 focus:ring-[#D9534F] focus:outline-none transition"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#D9534F] hover:bg-[#C13C38] text-white font-semibold py-3 rounded-xl shadow-lg transition-transform transform hover:scale-[1.02] focus:ring-2 focus:ring-[#D9534F] focus:ring-offset-2"
          >
            Login
          </button>

          {/* Test Mode Info */}
          {TEST_MODE && (
            <p className="text-center text-sm text-gray-600 mt-3">
              🧪 <strong>Test Mode:</strong> Use <b>test@example.com</b> /{" "}
              <b>password123</b>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
