import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Ask from './pages/Ask';
import Question from './pages/Question';
import Tags from './pages/Tags';
import Spinner from './components/Spinner';

// Add Suspense lazy loading for better performance
const Profile = React.lazy(() => import('./pages/Profile'));

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0A2328]">
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen">
            <Spinner size={2} />
          </div>
        }
      >
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route path="/ask" element={<Ask />} />
          <Route path="/questions/:id" element={<Question />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/questions/tagged/:tag" element={<Home />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
