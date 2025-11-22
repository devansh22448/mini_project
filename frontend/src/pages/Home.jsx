import React, { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Feed from '../components/Feed';
import TrendingPanel from '../components/TrendingPanel';
import { Flame } from 'lucide-react';

export default function Home() {
  // Extract search query from URL
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const q = params.get('q') || '';

  const [trendingOpen, setTrendingOpen] = useState(false);
  const { tag } = useParams();

  return (
    <>
      {/* Header with Trending Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4 sm:mb-6 px-2 sm:px-0">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-askit-text break-words">
          {q ? `Search Results` : tag ? `Questions tagged: ${tag}` : 'Questions'}
        </h1>
        <button
          onClick={() => setTrendingOpen(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-askit-red text-white text-sm font-medium hover:bg-red-600 transition-colors shadow-sm hover:shadow-md"
        >
          <Flame className="w-4 h-4" />
          <span className="hidden sm:inline">Trending</span>
        </button>
      </div>

      {/* Main Feed */}
      <div className="px-2 sm:px-0">
        <Feed q={q} tag={tag || undefined} />
      </div>

      {/* Trending Panel Modal */}
      <TrendingPanel open={trendingOpen} onClose={() => setTrendingOpen(false)} />
    </>
  );
}
