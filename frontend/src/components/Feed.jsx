import React, { useEffect, useState } from 'react';
import QuestionCard from './QuestionCard';
import Spinner from './Spinner';
import api from '../services/api';

export default function Feed({ q, tag }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError('');
    api
      .get('/questions', { params: { q: q || undefined, tag: tag || undefined } })
      .then((res) => {
        if (cancel) return;
        setItems(res.data.questions || []);
      })
      .catch((err) => {
        if (cancel) return;
        setError(err?.response?.data?.message || 'Failed to load questions');
      })
      .finally(() => {
        if (!cancel) setLoading(false);
      });
    return () => {
      cancel = true;
    };
  }, [q, tag]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size={2} />
        </div>
      ) : error ? (
        <div className="bg-askit-dark-cream border border-askit-red text-askit-text rounded-xl p-4">
          {error}
        </div>
      ) : (
        <div className="space-y-8">
          {items.map((question) => (
            <QuestionCard key={question._id} question={question} />
          ))}
        </div>
      )}
    </div>
  );
}
