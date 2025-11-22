import React, { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Spinner from "./Spinner";
import api from "../services/api";
import { Search, Filter } from "lucide-react";

export default function Feed({ q, tag }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError("");

    api
      .get("/questions", {
        params: { q: q || undefined, tag: tag || undefined },
      })
      .then((res) => {
        if (cancel) return;
        let questions = res.data.questions || [];
        
        // Sort questions
        if (sortBy === "latest") {
          questions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        } else if (sortBy === "popular") {
          questions.sort((a, b) => {
            const aVotes = Array.isArray(a.upvotes) ? a.upvotes.length : 0;
            const bVotes = Array.isArray(b.upvotes) ? b.upvotes.length : 0;
            return bVotes - aVotes;
          });
        }
        
        setItems(questions);
      })
      .catch((err) => {
        if (cancel) return;
        setError(err?.response?.data?.message || "Failed to load questions");
      })
      .finally(() => {
        if (!cancel) setLoading(false);
      });

    return () => {
      cancel = true;
    };
  }, [q, tag, sortBy]);

  return (
    <div className="w-full">
      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-askit-dark-cream p-4 md:p-6 mb-6 shadow-subtle">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-askit-text">
            {q && (
              <>
                <Search className="w-5 h-5 text-askit-red" />
                <span className="text-sm md:text-base">
                  Search results for: <strong>"{q}"</strong>
                </span>
              </>
            )}
            {tag && (
              <>
                <Filter className="w-5 h-5 text-askit-red" />
                <span className="text-sm md:text-base">
                  Tagged: <strong>#{tag}</strong>
                </span>
              </>
            )}
            {!q && !tag && (
              <span className="text-sm md:text-base text-askit-light-text">
                All Questions
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-askit-text">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg border border-askit-dark-cream bg-white text-askit-text focus:ring-2 focus:ring-askit-red focus:outline-none text-sm"
            >
              <option value="latest">Latest</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Spinner size={2} />
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6 text-center">
          <p className="font-semibold mb-2">Error Loading Questions</p>
          <p className="text-sm">{error}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-16 bg-askit-dark-cream rounded-2xl">
              <Search className="w-12 h-12 text-askit-light-text mx-auto mb-4 opacity-50" />
              <p className="text-askit-light-text text-lg mb-4">
                {q ? `No questions found for "${q}"` : tag ? `No questions tagged with "${tag}"` : "No questions yet"}
              </p>
              {(q || tag) && (
                <p className="text-askit-light-text text-sm">Try adjusting your search or browse all questions</p>
              )}
            </div>
          ) : (
            <>
              <p className="text-sm text-askit-light-text">
                Showing <strong>{items.length}</strong> question{items.length !== 1 ? "s" : ""}
              </p>
              {items.map((question) => (
                <QuestionCard key={question._id} question={question} />
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
