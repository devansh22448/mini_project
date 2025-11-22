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
      <div className="flex items-center justify-between mb-6 px-4 sm:px-0">
        <h1 className="text-2xl md:text-3xl font-bold text-askit-text">
          {q ? `Search Results` : tag ? `Questions tagged: ${tag}` : 'Questions'}
        </h1>
        <button
          onClick={() => setTrendingOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-askit-red text-white text-sm font-medium hover:bg-red-600 transition-colors shadow-sm hover:shadow-md"
        >
          <Flame className="w-4 h-4" />
          <span className="hidden sm:inline">Trending</span>
        </button>
      </div>

      {/* Main Feed */}
      <div className="px-4 sm:px-0">
        <Feed q={q} tag={tag || undefined} />
      </div>

      {/* Trending Panel Modal */}
      <TrendingPanel open={trendingOpen} onClose={() => setTrendingOpen(false)} />
    </>
  );
}
