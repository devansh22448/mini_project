import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  HelpCircle,
  Tag,
  Search,
  ChevronDown,
  Bell,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { signOutUser } from "../firebase.js/auth";
import NotificationMenu from "./NotificationMenu";
import Logo from "./ui/Logo";

export default function Navbar({ user: userProp }) {
  const { currentUser } = useAuth();
  const user = userProp || currentUser;
  const logged = Boolean(user);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenu, setIsMobileMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [typingTimer, setTypingTimer] = useState(null);

  // Close mobile menu when clicking outside or on route change
  useEffect(() => {
    if (!isMobileMenu) return;
    
    const handleClickOutside = (event) => {
      const nav = event.target.closest('nav');
      if (!nav) {
        setIsMobileMenu(false);
      }
    };
    
    const handleRouteChange = () => {
      setIsMobileMenu(false);
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [isMobileMenu]);

  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim()) {
      navigate(`/?q=${encodeURIComponent(search.trim())}`);
      setIsMobileMenu(false);
    } else {
      navigate(`/`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b border-gray-200 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16">
        {/* LEFT: Logo + Desktop links */}
        <div className="flex items-center space-x-6">
          <Link to="/" className="flex items-center space-x-2">
            <Logo />
          </Link>

          {/* Desktop Nav Links */}
          {logged && (
            <div className="hidden md:flex items-center space-x-4 text-gray-700">
              <Link
                to="/"
                className="flex items-center space-x-1 hover:text-askit-red"
              >
                <Home className="h-4 w-4" />
                <span className="text-sm font-medium">Home</span>
              </Link>

              <Link
                to="/following"
                className="flex items-center space-x-1 hover:text-askit-red"
              >
                <Users className="h-4 w-4" />
                <span className="text-sm font-medium">Following</span>
              </Link>

              <Link
                to="/my-questions"
                className="flex items-center space-x-1 hover:text-askit-red"
              >
                <HelpCircle className="h-4 w-4" />
                <span className="text-sm font-medium">My Questions</span>
              </Link>

              <Link
                to="/tags"
                className="flex items-center space-x-1 hover:text-askit-red"
              >
                <Tag className="h-4 w-4" />
                <span className="text-sm font-medium">Tags</span>
              </Link>
            </div>
          )}
        </div>

        {/* CENTER: Desktop Search */}
        {logged && (
          <div className="hidden md:flex relative items-center w-64 bg-gray-100 rounded-full px-3 py-1 shadow-inner">
            <Search
              className="h-4 w-4 text-gray-500 absolute left-3 cursor-pointer"
              onClick={handleSearch}
            />
            <input
              type="text"
              placeholder="Search AskIt..."
              className="w-full pl-8 bg-transparent text-gray-700 text-sm focus:outline-none"
              value={search}
              onChange={(e) => {
                const val = e.target.value;
                setSearch(val);
                if (typingTimer) clearTimeout(typingTimer);
                setTypingTimer(
                  setTimeout(() => {
                    if (val.trim())
                      navigate(`/?q=${encodeURIComponent(val.trim())}`);
                    else navigate(`/`);
                  }, 250)
                );
              }}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>
        )}

        {/* RIGHT: Buttons */}
        <div className="flex items-center space-x-4">
          {/* Ask Button (desktop only) */}
          {logged && (
            <Link
              to="/ask"
              className="hidden sm:inline-flex px-4 py-2 rounded-full bg-askit-red text-white text-sm font-medium hover:bg-red-600"
            >
              Ask Question
            </Link>
          )}

          {/* Notifications */}
          {logged && (
            <div className="relative">
              <button
                onClick={() => setIsNotifOpen((v) => !v)}
                className="p-2 rounded-full hover:bg-askit-dark-cream"
              >
                <Bell className="w-5 h-5 text-gray-700" />
              </button>
              <NotificationMenu open={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
            </div>
          )}

          {/* Profile dropdown */}
          {logged && (
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2"
              >
                <img
                  src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.displayName || user?.email || "User"}`}
                  alt={user?.displayName || "Profile"}
                  className="w-8 h-8 rounded-full border"
                />
                <ChevronDown className="h-4 w-4 text-gray-600" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white shadow-lg">
                  <div className="py-1">
                    <Link
                      to="/profile/me"
                      className="block px-4 py-2 text-sm hover:bg-gray-50"
                    >
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="block px-4 py-2 text-sm hover:bg-gray-50"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={async () => {
                        try {
                          await signOutUser();
                          window.location.href = "/";
                        } catch (err) {
                          console.error("Sign out error:", err);
                          window.location.href = "/";
                        }
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Mobile Hamburg Menu */}
          {logged && (
            <button
              className="md:hidden p-2 rounded-full hover:bg-gray-100"
              onClick={() => setIsMobileMenu(!isMobileMenu)}
            >
              {isMobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>
          )}

          {!logged && (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="text-gray-700 text-sm hover:text-askit-red"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-full bg-askit-red text-white text-sm hover:bg-red-600"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE MENU */}
      {logged && isMobileMenu && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg px-4 pb-4 pt-3 animate-fade-slide">
          {/* Mobile Search */}
          <div className="flex items-center w-full bg-gray-100 rounded-full px-3 py-2 mb-4">
            <Search className="h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search AskIt..."
              className="w-full pl-2 bg-transparent text-gray-700 text-sm focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
          </div>

          {/* Mobile Nav Links */}
          <div className="flex flex-col space-y-2 text-gray-700 text-sm">
            <Link
              to="/"
              onClick={() => setIsMobileMenu(false)}
              className="flex items-center space-x-2 py-2.5 hover:bg-gray-50 rounded-md px-2 transition"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>

            <Link
              to="/following"
              onClick={() => setIsMobileMenu(false)}
              className="flex items-center space-x-2 py-2.5 hover:bg-gray-50 rounded-md px-2 transition"
            >
              <Users className="h-4 w-4" />
              <span>Following</span>
            </Link>

            <Link
              to="/my-questions"
              onClick={() => setIsMobileMenu(false)}
              className="flex items-center space-x-2 py-2.5 hover:bg-gray-50 rounded-md px-2 transition"
            >
              <HelpCircle className="h-4 w-4" />
              <span>My Questions</span>
            </Link>

            <Link
              to="/tags"
              onClick={() => setIsMobileMenu(false)}
              className="flex items-center space-x-2 py-2.5 hover:bg-gray-50 rounded-md px-2 transition"
            >
              <Tag className="h-4 w-4" />
              <span>Tags</span>
            </Link>

            <Link
              to="/ask"
              onClick={() => setIsMobileMenu(false)}
              className="flex items-center space-x-2 py-2.5 bg-askit-red text-white rounded-md px-2 hover:bg-red-600 transition mt-2"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Ask Question</span>
            </Link>

            {/* Mobile Profile */}
            <Link
              to="/profile/me"
              onClick={() => setIsMobileMenu(false)}
              className="flex items-center space-x-2 py-2.5 hover:bg-gray-50 rounded-md px-2 transition"
            >
              <img
                src={user?.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.displayName || user?.email || "User"}`}
                alt={user?.displayName || "Profile"}
                className="w-6 h-6 rounded-full border"
              />
              <span>Profile</span>
            </Link>

            <Link
              to="/settings"
              onClick={() => setIsMobileMenu(false)}
              className="flex items-center space-x-2 py-2.5 hover:bg-gray-50 rounded-md px-2 transition"
            >
              <span>Settings</span>
            </Link>

            <button
              onClick={async () => {
                setIsMobileMenu(false);
                try {
                  await signOutUser();
                  window.location.href = "/";
                } catch (err) {
                  console.error("Sign out error:", err);
                  window.location.href = "/";
                }
              }}
              className="text-left py-2.5 hover:bg-gray-50 rounded-md flex items-center space-x-2 px-2 transition text-red-600"
            >
              <span>Sign out</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
