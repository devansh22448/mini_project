import React, { useEffect, useState } from "react";
import { X, ArrowUp } from "lucide-react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function TrendingPanel({ open, onClose }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!open) return;

    let cancel = false;

    api
      .get("/questions")
      .then((res) => {
        if (cancel) return;
        const qs = Array.isArray(res.data.questions) ? res.data.questions : [];

        const sorted = qs
          .slice()
          .sort(
            (a, b) =>
              (Array.isArray(b.upvotes) ? b.upvotes.length : 0) -
              (Array.isArray(a.upvotes) ? a.upvotes.length : 0)
          );

        setItems(sorted.slice(0, 15));
      })
      .catch(() => {});

    return () => {
      cancel = true;
    };
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-40 transition-all duration-300 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* --- Backdrop --- */}
      <div
        className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* --- Slide Panel --- */}
      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-[26rem] 
        bg-white/70 backdrop-blur-xl 
        shadow-2xl border-l border-white/40 
        transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}
        flex flex-col`}
      >
        {/* --- Header --- */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/40 bg-white/50">
          <h3 className="text-lg font-semibold text-gray-800">
            🔥 Trending Questions
          </h3>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* --- Content --- */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {items.map((q) => {
            const votes = Array.isArray(q.upvotes) ? q.upvotes.length : 0;

            return (
              <Link
                to={`/questions/${q._id || q.id}`}
                key={q._id || q.id}
                className="block p-4 rounded-xl bg-white hover:bg-gray-50 border shadow-md hover:shadow-lg transition-all"
              >
                <div className="text-sm font-semibold text-gray-800 leading-snug">
                  {q.title}
                </div>

                <div className="flex items-center gap-1 mt-2 text-gray-600 text-xs">
                  <ArrowUp className="w-4 h-4" />
                  {votes} votes
                </div>
              </Link>
            );
          })}

          {items.length === 0 && (
            <p className="text-center text-gray-500 text-sm py-10">
              No trending questions available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
