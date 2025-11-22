import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTags } from "../firebase.js/firestore";
import {
  FaReact,
  FaJsSquare,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaFire,
} from "react-icons/fa";
import { Tag as TagIcon, TrendingUp, Search as SearchIcon, Hash as HashIcon } from "lucide-react";
import Spinner from "../components/Spinner";

export default function Tags() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError("");

    getTags()
      .then((tags) => {
        if (!cancel) {
          setItems(tags);
        }
      })
      .catch((err) => {
        if (!cancel) {
          console.error("Error loading tags:", err);
          setError("Failed to load tags");
        }
      })
      .finally(() => {
        if (!cancel) setLoading(false);
      });

    return () => {
      cancel = true;
    };
  }, []);

  const iconFor = (name) => {
    const n = String(name || "").toLowerCase();
    if (n.includes("react")) return FaReact;
    if (n.includes("javascript") || n === "js") return FaJsSquare;
    if (n.includes("python") || n === "py") return FaPython;
    if (n.includes("html")) return FaHtml5;
    if (n.includes("css")) return FaCss3Alt;
    if (n.includes("sql") || n.includes("db")) return FaDatabase;
    return TagIcon;
  };

  const filteredTags = items.filter((tag) =>
    tag.tag?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedTags = [...filteredTags].sort((a, b) => (b.count || 0) - (a.count || 0));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
      {/* Header Section */}
      <div className="mb-6 sm:mb-8 md:mb-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-askit-text mb-2 sm:mb-3 tracking-tight">
              <span className="flex items-center gap-2 sm:gap-3">
                <HashIcon className="w-6 h-6 sm:w-8 sm:h-8 text-askit-red" />
                Explore Tags
              </span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-askit-light-text max-w-2xl">
              Discover trending topics, find questions you're interested in, and explore our community's knowledge base.
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-askit-light-text" />
          <input
            type="text"
            placeholder="Search tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-askit-dark-cream rounded-xl focus:border-askit-red focus:ring-2 focus:ring-askit-red/20 focus:outline-none transition-all text-sm sm:text-base shadow-sm hover:shadow-md"
          />
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <Spinner size={2} />
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-50 border-2 border-red-200 text-red-700 rounded-2xl p-6 sm:p-8 text-center shadow-sm">
          <p className="font-semibold mb-2 text-base sm:text-lg">Error Loading Tags</p>
          <p className="text-sm sm:text-base">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredTags.length === 0 && (
        <div className="text-center py-16 sm:py-20 bg-gradient-to-br from-askit-cream to-askit-dark-cream rounded-2xl border border-askit-dark-cream shadow-sm">
          <TagIcon className="w-12 h-12 sm:w-16 sm:h-16 text-askit-light-text mx-auto mb-4 opacity-50" />
          <p className="text-askit-text text-lg sm:text-xl mb-2 font-semibold">
            {searchQuery ? "No tags found" : "No tags found yet"}
          </p>
          <p className="text-askit-light-text text-sm sm:text-base">
            {searchQuery
              ? "Try searching with a different term"
              : "Tags will appear here as questions are posted"}
          </p>
        </div>
      )}

      {/* Tags Grid */}
      {!loading && !error && filteredTags.length > 0 && (
        <>
          {/* Stats Bar */}
          <div className="mb-6 flex flex-wrap items-center gap-3 sm:gap-4 text-sm text-askit-light-text">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-askit-dark-cream shadow-sm">
              <HashIcon className="w-4 h-4 text-askit-red" />
              <span className="font-medium">{sortedTags.length} tag{sortedTags.length !== 1 ? 's' : ''}</span>
            </div>
            {sortedTags.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-askit-dark-cream shadow-sm">
                <TrendingUp className="w-4 h-4 text-askit-red" />
                <span className="font-medium">{sortedTags[0].count || 0} questions in top tag</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {sortedTags.map((t, index) => {
              const Icon = iconFor(t.tag);
              const isTrending = index < 3 && (t.count || 0) > 0;
              
              return (
                <Link
                  key={t.tag}
                  to={`/questions/tagged/${t.tag}`}
                  className="group relative bg-white border-2 border-askit-dark-cream rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Trending Badge */}
                  {isTrending && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-askit-red to-red-600 text-white text-xs font-semibold rounded-full shadow-md">
                      <FaFire className="w-3 h-3" />
                      <span>Hot</span>
                    </div>
                  )}

                  {/* Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-askit-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon + Name */}
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-askit-red/10 to-askit-red/5 border-2 border-askit-red/20 text-askit-red rounded-xl flex items-center justify-center shadow-sm mr-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-askit-text group-hover:text-askit-red transition-colors truncate">
                          #{t.tag}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-askit-light-text text-xs sm:text-sm mb-4 line-clamp-2">
                      {t.description || `Discover questions tagged with #${t.tag}`}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center justify-between pt-4 border-t border-askit-dark-cream">
                      <div className="flex items-center gap-2 text-sm font-semibold text-askit-text">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4 text-askit-red"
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
                        <span>{t.count || 0}</span>
                        <span className="text-askit-light-text font-normal">
                          {t.count === 1 ? 'question' : 'questions'}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-askit-red group-hover:translate-x-1 transition-transform">
                        <span className="text-xs font-semibold">Explore</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
