import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import GoogleSignInButton from "../components/GoogleSignInButton";
import { loginUser } from "../firebase/auth";

export default function Login() {
  // Default test credentials
  const defaultEmail = "testuser@example.com";
  const defaultPassword = "Test@1234";

  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState(defaultPassword);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      // Firebase login (no backend)
      const userCredential = await loginUser(email, password);
      const user = userCredential.user;

      // Store user in localStorage
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userId", user.uid);

      toast.success("Login successful!");
      navigate("/home");
    } catch (err) {
      const errorMsg = err.message || "Login failed. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-askit-cream to-askit-dark-cream">
      {/* Left Section */}
      <div className="hidden md:flex flex-1 flex-col justify-center items-center bg-gradient-to-b from-askit-red to-red-600 text-white p-10 shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4">Welcome Back</h1>
        <p className="text-lg opacity-90 mb-8 text-center max-w-md">
          Share knowledge, ask questions, and grow with our community.
        </p>
        <div className="w-64 h-64 bg-white/10 rounded-2xl flex items-center justify-center">
          <span className="text-6xl font-bold text-white/30">?</span>
        </div>
      </div>

      {/* Right Section (Login Form) */}
      <div className="flex-1 flex justify-center items-center p-4 sm:p-6 md:p-10 min-h-screen md:min-h-auto">
        <form
          onSubmit={handleLogin}
          className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 w-full max-w-md space-y-6 border border-askit-dark-cream"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-askit-text mb-2">
              Sign In
            </h2>
            <p className="text-askit-light-text text-sm">
              Welcome back to AskIt
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-askit-text mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-askit-light-text" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 border border-askit-dark-cream rounded-lg bg-askit-dark-cream text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:outline-none transition text-sm sm:text-base"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-askit-text mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-askit-light-text" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 border border-askit-dark-cream rounded-lg bg-askit-dark-cream text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:outline-none transition text-sm sm:text-base"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-askit-light-text hover:text-askit-text"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-askit-red hover:bg-red-600 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg shadow-md transition-all transform hover:scale-105 disabled:scale-100 focus:ring-2 focus:ring-askit-red focus:ring-offset-2 text-sm sm:text-base"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-askit-dark-cream"></div>
            <span className="text-xs text-askit-light-text">OR</span>
            <div className="flex-1 h-px bg-askit-dark-cream"></div>
          </div>

          <GoogleSignInButton />

          {/* Footer */}
          <div className="text-center pt-4 border-t border-askit-dark-cream">
            <p className="text-askit-light-text text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-askit-red font-semibold hover:text-red-600 transition"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
