import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './ui/Logo';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const logged = Boolean(localStorage.getItem('accessToken'));
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-[#0A2328] z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <Logo />
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search questions..."
                className="w-full px-4 py-2 rounded-full border bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:bg-white dark:focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#3AAFA9] focus:border-transparent"
              />
              <div className="absolute right-3 top-2.5 text-white/60">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center space-x-4">
            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="p-2 rounded hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
              {theme === 'dark' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M17.293 13.293A8 8 0 116.707 2.707a7 7 0 0010.586 10.586z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-700"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4.22 2.47a1 1 0 011.415 0l.707.707a1 1 0 11-1.414 1.415l-.708-.708a1 1 0 010-1.414zM18 9a1 1 0 110 2h-1a1 1 0 110-2h1zM4.22 4.47a1 1 0 011.415 1.414l-.708.708A1 1 0 014.22 5.18l.708-.708zM10 16a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM3 9a1 1 0 110 2H2a1 1 0 110-2h1z" />
                </svg>
              )}
            </button>
            {logged ? (
              <>
                <Link
                  to="/ask"
                  className="px-4 py-2 rounded-full bg-[#3AAFA9] text-white hover:bg-[#2B7A78] transition-colors"
                >
                  Ask Question
                </Link>

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2"
                  >
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=John"
                      alt="Profile"
                      className="w-8 h-8 rounded-full ring-2 ring-[#3AAFA9]"
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-[#0A2328] ring-1 ring-black ring-opacity-5">
                      <div className="py-1">
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-sm text-white hover:bg-[#3AAFA9]/20"
                        >
                          Profile
                        </Link>
                        <Link
                          to="/settings"
                          className="block px-4 py-2 text-sm text-white hover:bg-[#3AAFA9]/20"
                        >
                          Settings
                        </Link>
                        <button
                          onClick={() => {
                            localStorage.clear();
                            window.location.reload();
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-[#3AAFA9]/20"
                        >
                          Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="space-x-3">
                <Link to="/login" className="text-white hover:text-[#3AAFA9]">
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-full bg-[#3AAFA9] text-white hover:bg-[#2B7A78] transition-colors"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
