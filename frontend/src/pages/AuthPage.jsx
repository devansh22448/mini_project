import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password };

      const res = await api.post(endpoint, payload);
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      if (res.data.user?.id) localStorage.setItem('userId', res.data.user.id);
      navigate('/');
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || `${isLogin ? 'Login' : 'Register'} failed`);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Welcome Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-askit-red text-white flex-col justify-center items-center p-12 shadow-md">
        <div className="max-w-md text-center">
          {/* Placeholder Illustration */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-askit-cream/20 rounded-full flex items-center justify-center shadow-subtle">
              <svg className="w-16 h-16 text-askit-cream" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
          </div>

          <h1 className="text-4xl font-bold mb-4 text-askit-cream">Welcome to AskIt</h1>
          <p className="text-xl mb-8 text-askit-cream">Share Knowledge, Get Answers.</p>

          {/* Toggle Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={() => setIsLogin(true)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md ${
                isLogin
                  ? 'bg-askit-cream text-askit-red'
                  : 'bg-askit-cream/20 text-askit-cream hover:bg-askit-cream/30'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-md ${
                !isLogin
                  ? 'bg-askit-cream text-askit-red'
                  : 'bg-askit-cream/20 text-askit-cream hover:bg-askit-cream/30'
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Form Section */}
      <div className="w-full lg:w-1/2 bg-askit-cream flex items-center justify-center p-8">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-askit-dark-cream">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-askit-text mb-2">
              {isLogin ? 'Sign In' : 'Create Account'}
            </h2>
            <p className="text-askit-light-text">
              {isLogin
                ? 'Welcome back! Please sign in to your account.'
                : 'Join our community and start asking questions.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full Name"
                  className="w-full px-4 py-3 border border-askit-dark-cream rounded-xl focus:outline-none focus:ring-2 focus:ring-askit-red focus:border-transparent transition-all duration-300 shadow-subtle bg-askit-dark-cream text-askit-text placeholder-askit-light-text"
                  required
                />
                <svg
                  className="absolute right-3 top-3.5 w-5 h-5 text-askit-light-text"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            )}

            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-askit-dark-cream rounded-xl focus:outline-none focus:ring-2 focus:ring-askit-red focus:border-transparent transition-all duration-300 shadow-subtle bg-askit-dark-cream text-askit-text placeholder-askit-light-text"
                required
              />
              <svg
                className="absolute right-3 top-3.5 w-5 h-5 text-askit-light-text"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </div>

            <div className="relative">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                className="w-full px-4 py-3 border border-askit-dark-cream rounded-xl focus:outline-none focus:ring-2 focus:ring-askit-red focus:border-transparent transition-all duration-300 shadow-subtle bg-askit-dark-cream text-askit-text placeholder-askit-light-text"
                required
              />
              <svg
                className="absolute right-3 top-3.5 w-5 h-5 text-askit-light-text"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm3 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
              </svg>
            </div>

            <button
              type="submit"
              className="w-full bg-askit-red text-white py-3 px-4 rounded-xl font-semibold hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-askit-red focus:ring-offset-2 focus:ring-offset-askit-cream transition-all duration-300 transform hover:scale-105 shadow-md"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-askit-light-text">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-askit-red hover:text-red-600 font-semibold transition-colors duration-300"
              >
                {isLogin ? 'Create Account' : 'Sign In'}
              </button>
            </p>
          </div>

          {/* Mobile Toggle Buttons */}
          <div className="lg:hidden mt-8 flex justify-center space-x-4">
            <button
              onClick={() => setIsLogin(true)}
              className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 shadow-md ${
                isLogin
                  ? 'bg-askit-red text-white'
                  : 'bg-askit-dark-cream text-askit-text hover:bg-askit-cream'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 shadow-md ${
                !isLogin
                  ? 'bg-askit-red text-white'
                  : 'bg-askit-dark-cream text-askit-text hover:bg-askit-cream'
              }`}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
