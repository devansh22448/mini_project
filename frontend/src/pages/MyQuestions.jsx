import React, { useEffect, useState } from 'react';
import api from '../services/api';
import QuestionCard from '../components/QuestionCard';

export default function MyQuestions() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError('');
    api
      .get('/questions')
      .then((res) => {
        if (cancel) return;
        const userId = localStorage.getItem('userId');
        const all = res.data.questions || [];
        setItems(userId ? all.filter((q) => String(q.author?._id) === String(userId)) : all);
      })
      .catch((e) => {
        if (cancel) return;
        setError(e?.response?.data?.message || 'Failed to load');
      })
      .finally(() => {
        if (!cancel) setLoading(false);
      });
    return () => {
        cancel = true;
    };
  }, []);

  if (loading) return <div className="px-6 py-10">Loading...</div>;
  if (error) return <div className="px-6 py-10">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold text-askit-text mb-4">My Questions</h1>
      <div className="space-y-6">
        {items.map((q) => (
          <QuestionCard key={q._id} question={q} />
        ))}
      </div>
    </div>
  );
}