import React, { Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Ask from './pages/Ask';
import Question from './pages/Question';
import Tags from './pages/Tags';
import Spinner from './components/Spinner';
import Layout from './components/Layout'; // ✅ Import Layout
import Navbar from './components/Navbar'; // ✅ Optional if you want navbar on all pages
import About from './pages/About';
import Contact from './pages/Contact';
import Following from './pages/Following';
import MyQuestions from './pages/MyQuestions';

// Lazy load heavy pages for performance
const Profile = React.lazy(() => import('./pages/Profile'));

function App() {
  const isAuthenticated = Boolean(localStorage.getItem('accessToken'));
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0A2328]">
      {/* Optional Navbar (kept above Layout so it stays fixed on top) */}
      <Navbar />

      {/* Suspense for lazy loading fallback */}
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen">
            <Spinner size={2} />
          </div>
        }
      >
        {/* ✅ Wrap all routes inside Layout */}
        <Layout>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Navigate to={isAuthenticated ? '/home' : '/login'} replace />} />
            <Route
              path="/home"
              element={isAuthenticated ? <Home /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/login"
              element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />}
            />
            <Route
              path="/register"
              element={!isAuthenticated ? <Register /> : <Navigate to="/" replace />}
            />

            {/* Protected Routes */}
            <Route path="/ask" element={isAuthenticated ? <Ask /> : <Navigate to="/login" />} />
            <Route
              path="/questions/:id"
              element={isAuthenticated ? <Question /> : <Navigate to="/login" />}
            />
            <Route path="/following" element={isAuthenticated ? <Following /> : <Navigate to="/login" />} />
            <Route path="/my-questions" element={isAuthenticated ? <MyQuestions /> : <Navigate to="/login" />} />
            <Route
              path="/profile/:id"
              element={isAuthenticated ? <Profile /> : <Navigate to="/login" />}
            />
            <Route path="/tags" element={isAuthenticated ? <Tags /> : <Navigate to="/login" />} />
            <Route
              path="/questions/tagged/:tag"
              element={isAuthenticated ? <Home /> : <Navigate to="/login" />}
            />
            <Route path="/about" element={isAuthenticated ? <About /> : <Navigate to="/login" />} />
            <Route path="/contact" element={isAuthenticated ? <Contact /> : <Navigate to="/login" />} />

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Suspense>
    </div>
  );
}

export default App;
