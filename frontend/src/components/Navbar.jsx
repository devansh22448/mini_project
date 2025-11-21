import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Users, HelpCircle, Tag, Search, ChevronDown, Bell } from 'lucide-react';
import NotificationMenu from './NotificationMenu';
import Logo from './ui/Logo';

export default function Navbar() {
  const logged = Boolean(localStorage.getItem('accessToken'));
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [typingTimer, setTypingTimer] = useState(null);
  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim()) navigate(`/?q=${encodeURIComponent(search.trim())}`);
    else navigate(`/`);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b border-gray-200 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16">
        {/* --- Left Section --- */}
        <div className="flex items-center space-x-6">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Logo />
          </Link>

          {/* Nav Links with Icons (only after login) */}
          {logged && (
          <div className="hidden md:flex items-center space-x-4 text-gray-700">
            <Link
              to="/"
              className="flex items-center space-x-1 hover:text-askit-red transition-colors"
            >
              <Home className="h-4 w-4" />
              <span className="text-sm font-medium">Home</span>
            </Link>

            <Link
              to="/following"
              className="flex items-center space-x-1 hover:text-askit-red transition-colors"
            >
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">Following</span>
            </Link>

            <Link
              to="/my-questions"
              className="flex items-center space-x-1 hover:text-askit-red transition-colors"
            >
              <HelpCircle className="h-4 w-4" />
              <span className="text-sm font-medium">My Questions</span>
            </Link>

            <Link
              to="/tags"
              className="flex items-center space-x-1 hover:text-askit-red transition-colors"
            >
              <Tag className="h-4 w-4" />
              <span className="text-sm font-medium">Tags</span>
            </Link>
          </div>
          )}
        </div>

        {/* --- Center Search Bar (only after login) --- */}
        {logged && (
          <div className="relative flex items-center w-64 bg-gray-100 rounded-full px-3 py-1 shadow-inner hover:shadow-md transition-all">
            <Search
              className="h-4 w-4 text-gray-500 absolute left-3 cursor-pointer"
              onClick={handleSearch}
            />
            <input
              type="text"
              placeholder="Search AskIt..."
              className="w-full pl-8 pr-2 py-1 bg-transparent text-gray-700 text-sm placeholder-gray-400 focus:outline-none"
              value={search}
              onChange={(e) => {
                const val = e.target.value;
                setSearch(val);
                if (typingTimer) clearTimeout(typingTimer);
                setTypingTimer(setTimeout(() => {
                  if (val.trim()) navigate(`/?q=${encodeURIComponent(val.trim())}`);
                  else navigate(`/`);
                }, 250));
              }}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </div>
        )}

        {/* --- Right Section --- */}
        <div className="flex items-center space-x-4">
          {logged ? (
            <>
              <Link
                to="/ask"
                className="hidden sm:inline-flex px-4 py-2 rounded-full bg-askit-red text-white text-sm font-medium hover:bg-red-600 transition-colors shadow-sm"
              >
                Ask Question
              </Link>

              {/* Notification Button */}
              <div className="relative">
                <button
                  onClick={() => setIsNotifOpen((v) => !v)}
                  className="p-2 rounded-full hover:bg-askit-dark-cream"
                >
                  <Bell className="w-5 h-5 text-gray-700" />
                </button>
                <NotificationMenu open={isNotifOpen} />
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2"
                >
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
                    alt="Profile"
                    className="w-8 h-8 rounded-full border border-gray-300 shadow-sm"
                  />
                  <ChevronDown className="h-4 w-4 text-gray-600" />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white shadow-lg ring-1 ring-gray-100">
                    <div className="py-1">
                      <Link
                        to="/profile/me"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Profile
                      </Link>
                      <Link
                        to="/settings"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Settings
                      </Link>
                      <button
                        onClick={() => {
                          localStorage.clear();
                          window.location.href = '/login';
                        }}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                to="/login"
                className="text-gray-700 hover:text-askit-red text-sm font-medium transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-full bg-askit-red text-white text-sm font-medium hover:bg-red-600 transition-colors shadow-sm"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
