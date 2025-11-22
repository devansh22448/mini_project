import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ThumbsUp, ThumbsDown, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { upvoteQuestion, downvoteQuestion, getQuestionById } from "../firebase.js/firestore";
import { useAuth } from "../context/AuthContext";

export default function QuestionCard({ question, onUpdate }) {
  const { currentUser } = useAuth();
  const author = question.author;
  const votes = Array.isArray(question.upvotes)
    ? question.upvotes.length
    : question.votes || 0;
  const [isVoting, setIsVoting] = useState(false);
  const [localQuestion, setLocalQuestion] = useState(question);

  // Sync local state when question prop changes
  useEffect(() => {
    setLocalQuestion(question);
  }, [question]);

  const canDelete = (() => {
    try {
      // Try to get user from localStorage (for backward compatibility) or use Firebase auth
      const uid = localStorage.getItem("userId") || localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user") || "{}").uid : null;
      return uid && (String(author?._id) === String(uid) || String(author?.id) === String(uid) || String(question.userId) === String(uid));
    } catch {
      return false;
    }
  })();

  const handleVote = async (type) => {
    if (isVoting) return;
    
    if (!currentUser) {
      toast.error('Please log in to vote');
      return;
    }

    try {
      setIsVoting(true);
      const questionId = localQuestion.id || localQuestion._id;
      const userId = currentUser.uid;
      
      const isUpvote = type === "up";
      const currentUpvotes = Array.isArray(localQuestion.upvotes) ? localQuestion.upvotes : [];
      const currentDownvotes = Array.isArray(localQuestion.downvotes) ? localQuestion.downvotes : [];
      
      // Check if user is toggling their vote
      const isToggling = isUpvote 
        ? currentUpvotes.includes(userId)
        : currentDownvotes.includes(userId);
      
      if (isUpvote) {
        await upvoteQuestion(questionId, userId);
        toast.success(isToggling ? 'Upvote removed!' : 'Upvoted!');
      } else {
        await downvoteQuestion(questionId, userId);
        toast.success(isToggling ? 'Downvote removed!' : 'Downvoted!');
      }
      
      // Wait a bit before refreshing to ensure Firestore has updated
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Refresh question data
      const updatedQuestion = await getQuestionById(questionId);
      if (updatedQuestion) {
        setLocalQuestion(updatedQuestion);
        // Notify parent component if callback exists
        if (onUpdate) {
          onUpdate(updatedQuestion);
        }
      }
    } catch (err) {
      console.error('Error voting:', err);
      toast.error(`Failed to vote: ${err.message || 'Unknown error'}`);
    } finally {
      setIsVoting(false);
    }
  };

  const handleDelete = async () => {
    if (!canDelete) return;
    if (!confirm("Delete this question? This action cannot be undone.")) return;

    try {
      const api = (await import("../services/api")).default;
      await api.delete(`/questions/${question.id || question._id}`);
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

  return (
    <div className="bg-white rounded-xl sm:rounded-2xl border border-askit-dark-cream shadow-subtle hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 p-4 sm:p-5 md:p-6">
      {/* Title */}
      <Link
        to={`/questions/${localQuestion.id || localQuestion._id}`}
        className="text-base sm:text-lg md:text-xl font-bold text-askit-text hover:text-askit-red transition-colors line-clamp-2 break-words"
      >
        {localQuestion.title}
      </Link>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-3">
        {localQuestion.tags?.slice(0, 3).map((tag) => (
          <Link
            key={tag}
            to={`/questions/tagged/${tag}`}
            className="px-3 py-1 text-xs rounded-full bg-askit-dark-cream text-askit-text border border-askit-dark-cream hover:bg-askit-red hover:text-white hover:border-askit-red transition-all"
          >
            #{tag}
          </Link>
        ))}
        {localQuestion.tags?.length > 3 && (
          <span className="px-3 py-1 text-xs text-askit-light-text">
            +{localQuestion.tags.length - 3} more
          </span>
        )}
      </div>

      {/* Body Preview */}
      <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base leading-relaxed text-askit-light-text line-clamp-2">
        {stripHtml(localQuestion.body || localQuestion.content || "").slice(0, 150)}
        {stripHtml(localQuestion.body || localQuestion.content || "").length > 150 ? "..." : ""}
      </p>

      {/* Footer */}
      <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        {/* Author */}
        <Link
          to={`/profile/${author?._id || author?.id || localQuestion.userId || ""}`}
          className="flex items-center gap-3 hover:opacity-80 transition"
        >
          <img
            src={
              author?.avatar ||
              author?.photoURL ||
              `https://api.dicebear.com/7.x/avataaars/svg?seed=${author?.name || author?.displayName || "User"}`
            }
            alt={author?.name || author?.displayName || "User"}
            className="w-10 h-10 rounded-full border-2 border-askit-red shadow-sm"
          />
          <div className="min-w-0">
            <div className="text-sm font-medium text-askit-text truncate">
              {author?.name || author?.displayName || "Anonymous"}
            </div>
            <div className="text-xs text-askit-light-text">
              {localQuestion.createdAt?.toDate 
                ? localQuestion.createdAt.toDate().toLocaleDateString()
                : new Date(localQuestion.createdAt || Date.now()).toLocaleDateString()}
            </div>
          </div>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto flex-wrap justify-start sm:justify-end">
          <button
            onClick={() => handleVote("up")}
            disabled={isVoting || !currentUser}
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-lg transition-all disabled:opacity-50 text-xs sm:text-sm min-h-[36px] ${
              currentUser && Array.isArray(localQuestion.upvotes) && localQuestion.upvotes.includes(currentUser.uid)
                ? 'bg-askit-red text-white'
                : 'bg-askit-dark-cream hover:bg-askit-red hover:text-white text-askit-text'
            }`}
            title={currentUser && Array.isArray(localQuestion.upvotes) && localQuestion.upvotes.includes(currentUser.uid) ? 'Remove upvote' : 'Upvote'}
          >
            <ThumbsUp className="w-4 h-4" />
            <span className="hidden sm:inline">Up</span>
          </button>

          <button
            onClick={() => handleVote("down")}
            disabled={isVoting || !currentUser}
            className={`flex items-center gap-1 px-2.5 sm:px-3 py-2 rounded-lg transition-all disabled:opacity-50 text-xs sm:text-sm min-h-[36px] ${
              currentUser && Array.isArray(localQuestion.downvotes) && localQuestion.downvotes.includes(currentUser.uid)
                ? 'bg-black text-white'
                : 'bg-askit-dark-cream hover:bg-black hover:text-white text-askit-text'
            }`}
            title={currentUser && Array.isArray(localQuestion.downvotes) && localQuestion.downvotes.includes(currentUser.uid) ? 'Remove downvote' : 'Downvote'}
          >
            <ThumbsDown className="w-4 h-4" />
            <span className="hidden sm:inline">Down</span>
          </button>

          <span className="text-xs sm:text-sm font-semibold text-askit-text bg-askit-dark-cream px-2.5 sm:px-3 py-1.5 rounded-lg min-h-[36px] flex items-center">
            {Array.isArray(localQuestion.upvotes) ? localQuestion.upvotes.length : votes}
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
