import React, { useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Spinner from "./Spinner";
import { getQuestions } from "../firebase.js/firestore";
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

    getQuestions()
      .then((questions) => {
        if (cancel) return;
        
        // Filter by search query
        let filtered = questions;
        if (q) {
          const query = q.toLowerCase();
          filtered = questions.filter(
            (q) =>
              q.title?.toLowerCase().includes(query) ||
              q.content?.toLowerCase().includes(query) ||
              q.tags?.some((t) => t.toLowerCase().includes(query))
          );
        }
        
        // Filter by tag
        if (tag) {
          filtered = filtered.filter((q) =>
            q.tags?.some((t) => t.toLowerCase() === tag.toLowerCase())
          );
        }
        
        // Sort questions based on selected option
        filtered.sort((a, b) => {
          if (sortBy === "latest") {
            // Sort by creation date (newest first)
            let aDate = 0;
            let bDate = 0;
            
            try {
              if (a.createdAt?.toDate) {
                aDate = a.createdAt.toDate().getTime();
              } else if (a.createdAt) {
                const dateA = new Date(a.createdAt);
                aDate = isNaN(dateA.getTime()) ? 0 : dateA.getTime();
              }
            } catch (e) {
              aDate = 0;
            }
            
            try {
              if (b.createdAt?.toDate) {
                bDate = b.createdAt.toDate().getTime();
              } else if (b.createdAt) {
                const dateB = new Date(b.createdAt);
                bDate = isNaN(dateB.getTime()) ? 0 : dateB.getTime();
              }
            } catch (e) {
              bDate = 0;
            }
            
            return bDate - aDate; // Descending order (newest first)
          } else if (sortBy === "popular") {
            // Sort by upvotes (most popular first)
            const aUpvotes = Array.isArray(a.upvotes) ? a.upvotes.length : 0;
            const aDownvotes = Array.isArray(a.downvotes) ? a.downvotes.length : 0;
            const aNetVotes = aUpvotes - aDownvotes;
            
            const bUpvotes = Array.isArray(b.upvotes) ? b.upvotes.length : 0;
            const bDownvotes = Array.isArray(b.downvotes) ? b.downvotes.length : 0;
            const bNetVotes = bUpvotes - bDownvotes;
            
            // Primary sort: net votes (upvotes - downvotes)
            if (bNetVotes !== aNetVotes) {
              return bNetVotes - aNetVotes;
            }
            
            // Secondary sort: if votes are equal, sort by date (newest first)
            let aDate = 0;
            let bDate = 0;
            
            try {
              if (a.createdAt?.toDate) {
                aDate = a.createdAt.toDate().getTime();
              } else if (a.createdAt) {
                const dateA = new Date(a.createdAt);
                aDate = isNaN(dateA.getTime()) ? 0 : dateA.getTime();
              }
            } catch (e) {
              aDate = 0;
            }
            
            try {
              if (b.createdAt?.toDate) {
                bDate = b.createdAt.toDate().getTime();
              } else if (b.createdAt) {
                const dateB = new Date(b.createdAt);
                bDate = isNaN(dateB.getTime()) ? 0 : dateB.getTime();
              }
            } catch (e) {
              bDate = 0;
            }
            
            return bDate - aDate;
          }
          
          return 0; // Default: no sort
        });
        
        console.log(`✅ Sorted ${filtered.length} questions by ${sortBy}`);
        
        // Force a new array reference to trigger re-render
        setItems([...filtered]);
      })
      .catch((err) => {
        if (cancel) return;
        console.error("Error loading questions:", err);
        setError("Failed to load questions. Please try again later.");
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
      <div className="bg-white rounded-xl sm:rounded-2xl border border-askit-dark-cream p-3 sm:p-4 md:p-6 mb-4 sm:mb-6 shadow-subtle">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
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

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <label className="text-xs sm:text-sm font-medium text-askit-text whitespace-nowrap">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 sm:flex-none px-3 py-2 rounded-lg border border-askit-dark-cream bg-white text-askit-text focus:ring-2 focus:ring-askit-red focus:outline-none text-xs sm:text-sm"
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
        <div className="space-y-4 sm:space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-12 sm:py-16 bg-askit-dark-cream rounded-xl sm:rounded-2xl px-4">
              <Search className="w-10 h-10 sm:w-12 sm:h-12 text-askit-light-text mx-auto mb-3 sm:mb-4 opacity-50" />
              <p className="text-askit-light-text text-base sm:text-lg mb-3 sm:mb-4">
                {q ? `No questions found for "${q}"` : tag ? `No questions tagged with "${tag}"` : "No questions yet"}
              </p>
              {(q || tag) && (
                <p className="text-askit-light-text text-xs sm:text-sm">Try adjusting your search or browse all questions</p>
              )}
            </div>
          ) : (
            <>
              <p className="text-xs sm:text-sm text-askit-light-text">
                Showing <strong>{items.length}</strong> question{items.length !== 1 ? "s" : ""}
              </p>
              {items.map((question) => (
                <QuestionCard key={question._id || question.id} question={question} />
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
