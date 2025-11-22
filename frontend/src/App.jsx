// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';
import Home from './pages/Home';
import QuestionDetail from './pages/QuestionDetail';
import AskQuestion from './pages/AskQuestion';
import Profile from './pages/Profile';
import SeedPage from './pages/SeedPage';
import MyQuestions from './pages/MyQuestions';
import Following from './pages/Following';
import Tags from './pages/Tags';
import About from './pages/About';
import Contact from './pages/Contact';
import Layout from './components/Layout';

function App() {
  const { currentUser: user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-askit-red"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
      
      {/* Landing page for unauthenticated, Home for authenticated */}
      <Route 
        path="/" 
        element={!user ? <Landing /> : <Layout user={user}><Home /></Layout>} 
      />
      
      {/* Authenticated routes */}
      {user && (
        <>
          <Route 
            path="/questions/:id" 
            element={<Layout user={user}><QuestionDetail user={user} /></Layout>} 
          />
          <Route 
            path="/question/:id" 
            element={<Layout user={user}><QuestionDetail user={user} /></Layout>} 
          />
          <Route 
            path="/questions/tagged/:tag" 
            element={<Layout user={user}><Home /></Layout>} 
          />
          <Route 
            path="/tags" 
            element={<Layout user={user}><Tags /></Layout>} 
          />
          <Route 
            path="/ask" 
            element={<Layout user={user}><AskQuestion /></Layout>} 
          />
          <Route 
            path="/profile/edit" 
            element={<Layout user={user}><Profile user={user} editMode={true} /></Layout>} 
          />
          <Route 
            path="/profile/me" 
            element={<Layout user={user}><Profile user={user} /></Layout>} 
          />
          <Route 
            path="/profile/:userId" 
            element={<Layout user={user}><Profile user={user} /></Layout>} 
          />
          <Route 
            path="/profile" 
            element={<Layout user={user}><Profile user={user} /></Layout>} 
          />
          <Route 
            path="/settings" 
            element={<Layout user={user}><Profile user={user} settingsMode={true} /></Layout>} 
          />
          <Route 
            path="/my-questions" 
            element={<Layout user={user}><MyQuestions /></Layout>} 
          />
          <Route 
            path="/following" 
            element={<Layout user={user}><Following /></Layout>} 
          />
          <Route 
            path="/seed" 
            element={<Layout user={user}><SeedPage /></Layout>} 
          />
          <Route 
            path="/about" 
            element={<Layout user={user}><About /></Layout>} 
          />
          <Route 
            path="/contact" 
            element={<Layout user={user}><Contact /></Layout>} 
          />
        </>
      )}
      
      {/* Public routes (accessible without auth) */}
      <Route 
        path="/about" 
        element={<About />} 
      />
      <Route 
        path="/contact" 
        element={<Contact />} 
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;