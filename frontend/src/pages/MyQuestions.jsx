import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getQuestions } from '../firebase.js/firestore';
import QuestionCard from '../components/QuestionCard';
import Spinner from '../components/Spinner';

export default function MyQuestions() {
  const { currentUser } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError('');
    
    if (!currentUser) {
      setLoading(false);
      return;
    }

    getQuestions()
      .then((questions) => {
        if (cancel) return;
        // Filter questions by current user
        const userQuestions = questions.filter(
          (q) => String(q.userId) === String(currentUser.uid)
        );
        setItems(userQuestions);
      })
      .catch((e) => {
        if (cancel) return;
        console.error('Error loading questions:', e);
        setError('Failed to load questions');
      })
      .finally(() => {
        if (!cancel) setLoading(false);
      });
    
    return () => {
      cancel = true;
    };
  }, [currentUser]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner size={2} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-6 text-center">
          <p className="font-semibold mb-2">Error Loading Questions</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-10">
      <h1 className="text-xl sm:text-2xl font-bold text-askit-text mb-4 sm:mb-6">My Questions</h1>
      {items.length === 0 ? (
        <div className="text-center py-12 sm:py-16 bg-askit-dark-cream rounded-xl sm:rounded-2xl px-4">
          <p className="text-askit-light-text text-base sm:text-lg mb-4">You haven't asked any questions yet.</p>
          <a href="/ask" className="text-askit-red hover:text-red-600 font-semibold text-sm sm:text-base">
            Ask your first question →
          </a>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {items.map((q) => (
            <QuestionCard key={q.id || q._id} question={q} />
          ))}
        </div>
      )}
    </div>
  );
}