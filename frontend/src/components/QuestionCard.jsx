import React from 'react';
import { Link } from 'react-router-dom';

export default function QuestionCard({ question }) {
  const author = question.author;
  const votes = Array.isArray(question.upvotes) ? question.upvotes.length : (question.votes || 0);
  const canDelete = (() => {
    try {
      const uid = localStorage.getItem('userId');
      return uid && (String(author?._id) === String(uid));
    } catch (e) { return false; }
  })();

  const handleVote = async (type) => {
    try {
      const res = await (await import('../services/api')).default.post(`/questions/${question._id || question.id}/vote`, { type });
      // optimistically update count
      if (type === 'up') {
        question.upvotes = Array.isArray(question.upvotes) ? [...question.upvotes, 'me'] : ['me'];
      }
    } catch (e) {}
  };

  const handleDelete = async () => {
    if (!canDelete) return;
    if (!confirm('Delete this question?')) return;
    try {
      const api = (await import('../services/api')).default;
      await api.delete(`/questions/${question._id || question.id}`);
      window.location.reload();
    } catch (e) {}
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-subtle hover:shadow-md transition-shadow border border-askit-dark-cream">
      <Link
        to={`/questions/${question._id || question.id}`}
        className="text-xl font-semibold text-askit-text hover:text-askit-red transition-colors"
      >
        {question.title}
      </Link>

      <div className="flex flex-wrap gap-2 mt-3">
        {question.tags?.map((tag) => (
          <Link
            key={tag}
            to={`/questions/tagged/${tag}`}
            className="px-3 py-1 text-xs bg-askit-dark-cream text-askit-text rounded-full hover:bg-askit-red hover:text-white transition-colors"
          >
            {tag}
          </Link>
        ))}
      </div>

      <div className="mt-4 text-base text-askit-light-text">
        {question.body?.slice(0, 200)}
        {question.body && question.body.length > 200 ? '...' : ''}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={author?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=AskIt'}
            alt={author?.name}
            className="w-8 h-8 rounded-full mr-3 ring-2 ring-askit-red shadow-subtle"
          />
          <div>
            <div className="text-sm font-medium text-askit-text">{author?.name}</div>
            <div className="text-xs text-askit-light-text">
              {question.createdAt && new Date(question.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-askit-light-text">
          <button onClick={() => handleVote('up')} className="px-2 py-1 rounded bg-askit-dark-cream hover:bg-askit-red hover:text-white">▲ Upvote</button>
          <button onClick={() => handleVote('down')} className="px-2 py-1 rounded bg-askit-dark-cream hover:bg-askit-red hover:text-white">▼ Downvote</button>
          <span>{votes} votes</span>
          {canDelete && (
            <button onClick={handleDelete} className="px-2 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200">Delete</button>
          )}
        </div>
      </div>
    </div>
  );
}
