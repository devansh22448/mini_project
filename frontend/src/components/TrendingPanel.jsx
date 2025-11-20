import React from 'react';
import { X } from 'lucide-react';
import { questions } from '../data/questions';

export default function TrendingPanel({ open, onClose }) {
  return (
    <div className={`fixed inset-0 z-40 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      {/* Slide-over */}
      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-[26rem] bg-white border-l border-askit-dark-cream shadow-xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-4 border-b border-askit-dark-cream">
          <h3 className="text-lg font-semibold text-askit-text">Trending Questions</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-askit-dark-cream">
            <X className="w-5 h-5 text-askit-light-text" />
          </button>
        </div>
        <div className="p-4 space-y-4 overflow-y-auto h-full">
          {questions
            .slice()
            .sort((a, b) => (b.votes + b.viewCount) - (a.votes + a.viewCount))
            .slice(0, 15)
            .map((q) => (
              <div key={q.id || q._id} className="p-3 rounded-lg border border-askit-dark-cream hover:border-askit-red transition-colors">
                <div className="text-sm font-medium text-askit-text">{q.title}</div>
                <div className="mt-1 text-xs text-askit-light-text">{q.votes} votes · {q.viewCount} views</div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}