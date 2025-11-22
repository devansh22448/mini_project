// src/pages/Profile.jsx
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getUserDocument } from '../firebase.js/firestore';
import { useAuth } from '../context/AuthContext';

export default function Profile({ user: currentUserProp, editMode, settingsMode }) {
  const { currentUser: authUser } = useAuth();
  const currentUser = currentUserProp || authUser;
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        // Handle /profile/me route
        if (userId === 'me' || (!userId && currentUser)) {
          const userData = await getUserDocument(currentUser?.uid);
          setUser(userData);
        } else if (userId) {
          const userData = await getUserDocument(userId);
          setUser(userData);
        } else if (currentUser) {
          const userData = await getUserDocument(currentUser.uid);
          setUser(userData);
        }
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
    <div className="max-w-4xl mx-auto px-3 sm:px-4 md:p-4">
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-200 rounded-full flex items-center justify-center text-3xl sm:text-4xl font-bold text-gray-500 flex-shrink-0">
            {user.displayName?.charAt(0) || 'U'}
          </div>
          <div className="text-center sm:text-left flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold break-words">{user.displayName || 'User'}</h1>
            <p className="text-sm sm:text-base text-gray-600 break-words">{user.email}</p>
            {user.bio && <p className="mt-2 text-sm sm:text-base text-gray-700 break-words">{user.bio}</p>}
          </div>
        </div>

        <div className="mt-6 sm:mt-8">
          <h2 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">About</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <h3 className="font-medium text-gray-700">Member since</h3>
              <p>
                {user.createdAt?.toDate 
                  ? user.createdAt.toDate().toLocaleDateString()
                  : user.createdAt 
                  ? new Date(user.createdAt).toLocaleDateString()
                  : 'N/A'}
              </p>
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

        {currentUser?.uid === (user.id || user.uid) && !editMode && !settingsMode && (
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              to="/profile/edit"
              className="w-full sm:w-auto text-center bg-askit-red text-white px-6 py-2.5 rounded-lg hover:bg-red-600 transition text-sm sm:text-base font-medium"
            >
              Edit Profile
            </Link>
            <Link
              to="/settings"
              className="w-full sm:w-auto text-center bg-gray-600 text-white px-6 py-2.5 rounded-lg hover:bg-gray-700 transition text-sm sm:text-base font-medium"
            >
              Settings
            </Link>
          </div>
        )}
        
        {editMode && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Edit Profile</h2>
            <p className="text-gray-600">Profile editing functionality coming soon...</p>
            <button
              onClick={() => navigate('/profile/me')}
              className="mt-4 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
            >
              Cancel
            </button>
          </div>
        )}
        
        {settingsMode && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">Settings</h2>
            <p className="text-gray-600">Settings functionality coming soon...</p>
            <button
              onClick={() => navigate('/profile/me')}
              className="mt-4 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
            >
              Back to Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
}