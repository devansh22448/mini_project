import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      const accessToken = res?.data?.accessToken || res?.data?.token;
      if (accessToken) localStorage.setItem("accessToken", accessToken);
      if (res?.data?.refreshToken)
        localStorage.setItem("refreshToken", res.data.refreshToken);
      navigate("/");
    } catch (err) {
      alert("Login failed, please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-askit-cream">
      {/* Left Section */}
      <div className="flex-1 flex flex-col justify-center items-center bg-askit-red text-white p-10 rounded-b-3xl md:rounded-none shadow-md">
        <h1 className="text-4xl font-extrabold mb-4 text-askit-cream">
          Welcome Back to AskIt
        </h1>
        <p className="text-lg opacity-90 mb-6 text-center max-w-md text-askit-cream">
          Share knowledge, ask questions, and grow with the community.
        </p>
        <img
          src="/src/assets/askit.jpg"
          alt="AskIt Illustration"
          className="w-64 md:w-80 drop-shadow-lg rounded-xl shadow-subtle"
        />
      </div>

      {/* Right Section (Form) */}
      <div className="flex-1 flex justify-center items-center p-10">
        <form
          onSubmit={handleLogin}
          className="bg-white shadow-md rounded-xl p-8 w-full max-w-md space-y-6 border border-askit-dark-cream"
        >
          <h2 className="text-3xl font-bold text-askit-text text-center">
            Sign In
          </h2>
          <p className="text-askit-light-text text-center">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-askit-red font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>

          <div>
            <label className="block text-sm font-semibold text-askit-text mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-3 border border-askit-dark-cream rounded-xl focus:ring-2 focus:ring-askit-red focus:outline-none transition shadow-subtle bg-askit-dark-cream text-askit-text placeholder-askit-light-text"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-askit-text mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-3 border border-askit-dark-cream rounded-xl focus:ring-2 focus:ring-askit-red focus:outline-none transition shadow-subtle bg-askit-dark-cream text-askit-text placeholder-askit-light-text"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-askit-red hover:bg-red-600 text-white font-semibold py-3 rounded-xl shadow-md transition-transform transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-askit-red focus:ring-offset-2 focus:ring-offset-askit-cream"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
