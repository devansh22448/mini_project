import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { FaReact, FaJsSquare, FaPython, FaHtml5, FaCss3Alt, FaDatabase, FaTag } from 'react-icons/fa';

export default function Tags() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError('');
    api
      .get('/tags')
      .then((res) => {
        if (cancel) return;
        setItems(res.data.tags || []);
      })
      .catch((e) => {
        if (cancel) return;
        setError(e?.response?.data?.message || 'Failed to load tags');
      })
      .finally(() => {
        if (!cancel) setLoading(false);
      });
    return () => {
      cancel = true;
    };
  }, []);

  const iconFor = (name) => {
    const n = String(name || '').toLowerCase();
    if (n.includes('react')) return FaReact;
    if (n.includes('javascript') || n === 'js') return FaJsSquare;
    if (n.includes('python') || n === 'py') return FaPython;
    if (n.includes('html')) return FaHtml5;
    if (n.includes('css')) return FaCss3Alt;
    if (n.includes('sql') || n.includes('db')) return FaDatabase;
    return FaTag;
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Page Title */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-askit-red mb-2">Popular Tags</h1>
        <p className="text-askit-light-text">
          Explore trending topics and connect with people discussing what matters to you.
        </p>
      </div>

      {/* Tag Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((t) => (
          <div
            key={t.tag}
            className="bg-askit-cream border border-askit-dark-cream rounded-2xl p-6 shadow-subtle hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
          >
            {/* Header with Icon and Name */}
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 bg-askit-dark-cream text-askit-red rounded-xl flex items-center justify-center text-2xl font-bold shadow-inner mr-3">
                {React.createElement(iconFor(t.tag), { className: 'w-6 h-6' })}
              </div>
              <h2 className="text-xl font-semibold text-askit-text">
                <Link
                  to={`/questions/tagged/${t.tag}`}
                  className="hover:text-askit-red transition-colors"
                >
                  #{t.tag}
                </Link>
              </h2>
            </div>

            {/* Description */}
            <p className="text-askit-light-text text-sm leading-relaxed mb-4">Trending tag</p>

            {/* Stats */}
            <div className="flex justify-between text-sm text-askit-text">
              <div className="flex items-center space-x-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-askit-red"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8h18M3 16h18"
                  />
                </svg>
                <span>{t.count} questions</span>
              </div>

              <div className="flex items-center space-x-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-askit-red"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>—</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
