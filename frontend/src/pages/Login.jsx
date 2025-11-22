import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import GoogleSignInButton from "../components/GoogleSignInButton";
import { loginUser } from "../firebase.js/auth";
import askitImage from "../assets/askit.jpg";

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

      // Firebase login
      await loginUser(email, password);
      
      // AuthContext will automatically update the user state
      toast.success("Login successful!");
      navigate("/");
    } catch (err) {
      console.error('Login error:', err);
      
      let errorMsg = "Login failed. Please try again.";
      
      // Handle Firebase auth errors
      if (err.code) {
        switch (err.code) {
          case 'auth/user-not-found':
            errorMsg = 'No account found with this email. Please sign up.';
            break;
          case 'auth/wrong-password':
            errorMsg = 'Incorrect password. Please try again.';
            break;
          case 'auth/invalid-email':
            errorMsg = 'Invalid email address.';
            break;
          case 'auth/network-request-failed':
            errorMsg = 'Network error. Please check your internet connection and try again.';
            break;
          case 'auth/too-many-requests':
            errorMsg = 'Too many failed attempts. Please try again later.';
            break;
          default:
            errorMsg = err.message || `Error: ${err.code}`;
        }
      } else if (err.message) {
        errorMsg = err.message;
      }
      
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col md:flex-row bg-gradient-to-br from-askit-cream to-askit-dark-cream overflow-hidden">
      {/* Left Section */}
      <div className="hidden md:flex md:w-1/2 lg:w-[45%] flex-col justify-center items-center bg-gradient-to-b from-askit-red to-red-600 text-white p-4 lg:p-6 xl:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 text-center mb-3 lg:mb-4 w-full max-w-lg">
          <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold mb-2 lg:mb-3">Welcome Back</h1>
          <p className="text-xs md:text-sm lg:text-base opacity-90 mb-3 lg:mb-4 text-center px-4">
            Share knowledge, ask questions, and grow with our community.
          </p>
        </div>
        <div className="relative z-10 w-full max-w-lg flex items-center justify-center px-4">
          <img 
            src={askitImage} 
            alt="Q&A Community" 
            className="w-full h-auto rounded-2xl shadow-2xl object-contain"
            style={{ maxHeight: 'calc(100vh - 280px)' }}
          />
        </div>
      </div>

      {/* Right Section (Login Form) */}
      <div className="w-full md:w-1/2 lg:w-[55%] flex justify-center items-center p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 h-screen overflow-hidden">
        <form
          onSubmit={handleLogin}
          className="bg-white shadow-xl rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-7 w-full max-w-md space-y-3 sm:space-y-4 md:space-y-5 border border-askit-dark-cream max-h-full overflow-y-auto scrollbar-hide"
        >
          <div className="text-center mb-3 sm:mb-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-askit-text mb-1">
              Sign In
            </h2>
            <p className="text-askit-light-text text-xs sm:text-sm">
              Welcome back to AskIt
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-xs sm:text-sm break-words">
              {error}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-askit-text mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-askit-light-text" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-askit-dark-cream rounded-lg bg-askit-dark-cream text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:outline-none transition text-sm sm:text-base"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-askit-text mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-askit-light-text" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 sm:pl-11 pr-10 sm:pr-11 py-2.5 sm:py-3 border border-askit-dark-cream rounded-lg bg-askit-dark-cream text-askit-text placeholder-askit-light-text focus:ring-2 focus:ring-askit-red focus:outline-none transition text-sm sm:text-base"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-askit-light-text hover:text-askit-text touch-manipulation p-1"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-askit-red hover:bg-red-600 disabled:bg-gray-400 text-white font-semibold py-2.5 sm:py-3 rounded-lg shadow-md transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:scale-100 disabled:cursor-not-allowed focus:ring-2 focus:ring-askit-red focus:ring-offset-2 text-sm sm:text-base touch-manipulation min-h-[44px]"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2 sm:gap-3 my-3 sm:my-4">
            <div className="flex-1 h-px bg-askit-dark-cream"></div>
            <span className="text-xs text-askit-light-text whitespace-nowrap">OR</span>
            <div className="flex-1 h-px bg-askit-dark-cream"></div>
          </div>

          <GoogleSignInButton />

          {/* Footer */}
          <div className="text-center pt-3 sm:pt-4 border-t border-askit-dark-cream">
            <p className="text-askit-light-text text-xs sm:text-sm">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-askit-red font-semibold hover:text-red-600 transition underline"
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
