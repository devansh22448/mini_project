import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ThumbsUp, ThumbsDown, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function QuestionCard({ question }) {
  const author = question.author;
  const votes = Array.isArray(question.upvotes)
    ? question.upvotes.length
    : question.votes || 0;
  const [isVoting, setIsVoting] = useState(false);

  const canDelete = (() => {
    try {
      const uid = localStorage.getItem("userId");
      return uid && String(author?._id) === String(uid);
    } catch {
      return false;
    }
  })();

  const handleVote = async (type) => {
    if (isVoting) return;
    try {
      setIsVoting(true);
      const api = (await import("../services/api")).default;
      await api.post(`/questions/${question._id || question.id}/vote`, {
        type,
      });

      if (type === "up") {
        question.upvotes = Array.isArray(question.upvotes)
          ? [...question.upvotes, "me"]
          : ["me"];
      }
      toast.success(`${type === "up" ? "Upvoted" : "Downvoted"}!`);
    } catch (err) {
      toast.error("Failed to vote");
    } finally {
      setIsVoting(false);
    }
  };

  const handleDelete = async () => {
    if (!canDelete) return;
    if (!confirm("Delete this question? This action cannot be undone.")) return;

    try {
      const api = (await import("../services/api")).default;
      await api.delete(`/questions/${question._id || question.id}`);
      toast.success("Question deleted!");
      window.location.reload();
    } catch (err) {
      toast.error("Failed to delete question");
    }
  };

  const stripHtml = (html) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const bodyPreview = stripHtml(question.body || "").slice(0, 150);

  return (
    <div className="bg-white rounded-2xl border border-askit-dark-cream shadow-subtle hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 p-5 sm:p-6">
      {/* Title */}
      <Link
        to={`/questions/${question._id || question.id}`}
        className="text-lg sm:text-xl font-bold text-askit-text hover:text-askit-red transition-colors line-clamp-2"
      >
        {question.title}
      </Link>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-3">
        {question.tags?.slice(0, 3).map((tag) => (
          <Link
            key={tag}
            to={`/questions/tagged/${tag}`}
            className="px-3 py-1 text-xs rounded-full bg-askit-dark-cream text-askit-text border border-askit-dark-cream hover:bg-askit-red hover:text-white hover:border-askit-red transition-all"
          >
            #{tag}
          </Link>
        ))}
        {question.tags?.length > 3 && (
          <span className="px-3 py-1 text-xs text-askit-light-text">
            +{question.tags.length - 3} more
          </span>
        )}
      </div>

      {/* Body Preview */}
      <p className="mt-4 text-sm sm:text-base leading-relaxed text-askit-light-text line-clamp-2">
        {bodyPreview}
        {bodyPreview.length > 150 ? "..." : ""}
      </p>

      {/* Footer */}
      <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Author */}
        <Link
          to={`/profile/${author?._id}`}
          className="flex items-center gap-3 hover:opacity-80 transition"
        >
          <img
            src={
              author?.avatar ||
              `https://api.dicebear.com/7.x/avataaars/svg?seed=${author?.name || "User"}`
            }
            alt={author?.name}
            className="w-10 h-10 rounded-full border-2 border-askit-red shadow-sm"
          />
          <div className="min-w-0">
            <div className="text-sm font-medium text-askit-text truncate">
              {author?.name || "Anonymous"}
            </div>
            <div className="text-xs text-askit-light-text">
              {new Date(question.createdAt).toLocaleDateString()}
            </div>
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto flex-wrap justify-start sm:justify-end">
          <button
            onClick={() => handleVote("up")}
            disabled={isVoting}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-askit-dark-cream hover:bg-askit-red hover:text-white text-askit-text transition-all disabled:opacity-50 text-sm"
            title="Upvote"
          >
            <ThumbsUp className="w-4 h-4" />
            <span className="hidden sm:inline">Up</span>
          </button>

          <button
            onClick={() => handleVote("down")}
            disabled={isVoting}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-askit-dark-cream hover:bg-black hover:text-white text-askit-text transition-all disabled:opacity-50 text-sm"
            title="Downvote"
          >
            <ThumbsDown className="w-4 h-4" />
            <span className="hidden sm:inline">Down</span>
          </button>

          <span className="text-sm font-semibold text-askit-text bg-askit-dark-cream px-3 py-1.5 rounded-lg">
            {votes}
          </span>

          {canDelete && (
            <button
              onClick={handleDelete}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-all text-sm"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Delete</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
