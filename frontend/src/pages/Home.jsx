import React, { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import Feed from '../components/Feed';
import TrendingPanel from '../components/TrendingPanel';

export default function Home() {
  // ✅ Extract search query from URL
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const q = params.get('q') || '';

  // ✅ Define filter logic
  const filter = q
    ? (item) =>
        item.title.toLowerCase().includes(q.toLowerCase()) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q.toLowerCase()))
    : null;

  const [trendingOpen, setTrendingOpen] = useState(false);
  const { tag } = useParams();
  return (
    <>
      <div className="flex items-center justify-end">
        <button
          onClick={() => setTrendingOpen(true)}
          className="px-4 py-2 rounded-full bg-askit-red text-white text-sm font-medium hover:bg-red-600 transition-colors shadow-sm"
        >
          Trending Questions
        </button>
      </div>
      <div className="flex flex-col lg:flex-row gap-8 pt-2">
        <main className="flex-1">
          <Feed q={q} tag={tag || undefined} />
        </main>
      </div>
      <TrendingPanel open={trendingOpen} onClose={() => setTrendingOpen(false)} />
    </>
  );
}
