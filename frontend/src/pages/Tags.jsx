import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import {
  FaReact,
  FaJsSquare,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaTag,
} from "react-icons/fa";

export default function Tags() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancel = false;
    api
      .get("/tags")
      .then((res) => {
        if (!cancel) setItems(res.data.tags || []);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancel) setLoading(false);
      });

    return () => (cancel = true);
  }, []);

  const iconFor = (name) => {
    const n = String(name || "").toLowerCase();
    if (n.includes("react")) return FaReact;
    if (n.includes("javascript") || n === "js") return FaJsSquare;
    if (n.includes("python") || n === "py") return FaPython;
    if (n.includes("html")) return FaHtml5;
    if (n.includes("css")) return FaCss3Alt;
    if (n.includes("sql") || n.includes("db")) return FaDatabase;
    return FaTag;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Title */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-askit-red tracking-tight">
          Popular Tags
        </h1>
        <p className="text-askit-light-text mt-2 text-sm sm:text-base">
          Explore trending topics and find questions you’re interested in.
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center text-askit-text py-20 text-lg">
          Loading tags...
        </div>
      )}

      {/* Tags Grid */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t) => (
            <div
              key={t.tag}
              className="bg-white border border-askit-dark-cream rounded-2xl p-6 shadow-subtle hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon + Name */}
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-askit-cream border border-askit-dark-cream text-askit-red rounded-xl flex items-center justify-center shadow-inner mr-4">
                  {React.createElement(iconFor(t.tag), {
                    className: "w-6 h-6",
                  })}
                </div>

                <Link
                  to={`/questions/tagged/${t.tag}`}
                  className="text-xl font-semibold text-askit-text hover:text-askit-red transition-colors"
                >
                  #{t.tag}
                </Link>
              </div>

              {/* Description */}
              <p className="text-askit-light-text text-sm mb-4">
                Discover questions tagged with #{t.tag}
              </p>

              {/* Stats */}
              <div className="flex justify-between text-sm font-medium text-askit-text">
                <div className="flex items-center gap-1">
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
                      d="M3 8h18M3 16h18"
                    />
                  </svg>
                  <span>{t.count} questions</span>
                </div>

                <div className="flex items-center gap-1 text-askit-red">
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>Active</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
