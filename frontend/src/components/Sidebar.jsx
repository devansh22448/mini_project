import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: 'home' },
    { label: 'Following', path: '/following', icon: 'users' },
    { label: 'My Questions', path: '/my-questions', icon: 'message-square' },
    { label: 'Tags', path: '/tags', icon: 'tag' },
  ];

  const renderIcon = (name) => {
    switch (name) {
      case 'home':
        return (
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
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        );
      case 'users':
        return (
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
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        );
      case 'message-square':
        return (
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
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
        );
      case 'tag':
        return (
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
              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z"
            />
          </svg>
        );
    }
  };

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-askit-cream border-r border-askit-dark-cream px-4 py-6 overflow-y-auto hidden md:block shadow-subtle">
      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
              location.pathname === item.path
                ? 'bg-askit-red text-white shadow-md'
                : 'text-askit-text hover:bg-askit-dark-cream'
            }`}
          >
            {renderIcon(item.icon)}
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Trending Tags Section */}
      <div className="mt-8">
        <h3 className="font-semibold text-askit-text px-4 mb-4">Trending Tags</h3>
        <div className="space-y-2">
          {['React', 'JavaScript', 'Node.js', 'MongoDB'].map((tag) => (
            <Link
              key={tag}
              to={`/tags/${tag}`}
              className="block px-4 py-2 text-sm text-askit-light-text hover:bg-askit-dark-cream rounded-xl"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
