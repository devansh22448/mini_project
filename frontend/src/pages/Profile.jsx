// src/pages/Profile.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserDocument } from '../firebase.js/firestore';

export default function Profile({ user: currentUser }) {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        const userData = await getUserDocument(userId || currentUser?.uid);
        setUser(userData);
      } catch (error) {
        console.error('Error loading user:', error);
      } finally {
        setLoading(false);
      }
    };

    if (userId || currentUser) {
      loadUser();
    }
  }, [userId, currentUser]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-askit-red"></div>
      </div>
    );
  }

  if (!user) {
    return <div className="p-4">User not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-4xl font-bold text-gray-500">
            {user.displayName?.charAt(0) || 'U'}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user.displayName || 'User'}</h1>
            <p className="text-gray-600">{user.email}</p>
            {user.bio && <p className="mt-2 text-gray-700">{user.bio}</p>}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">About</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-gray-700">Member since</h3>
              <p>{new Date(user.createdAt?.toDate()).toLocaleDateString()}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Questions</h3>
              <p>{user.questionsCount || 0}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Answers</h3>
              <p>{user.answersCount || 0}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Reputation</h3>
              <p>{user.reputation || 0}</p>
            </div>
          </div>
        </div>

        {currentUser?.uid === user.id && (
          <div className="mt-8">
            <Link
              to="/profile/edit"
              className="bg-askit-red text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Edit Profile
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}