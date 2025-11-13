import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/ui/Logo';
import toast from 'react-hot-toast';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { name, email, password });
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      if (res.data.user?.id) localStorage.setItem('userId', res.data.user.id);
      navigate('/');
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-[#072024] rounded-xl shadow-md p-6">
        <div className="flex flex-col items-center mb-4">
          <Logo />
          <p className="text-sm text-gray-500 dark:text-gray-300 mt-2">
            Create your account to ask and answer questions.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="sr-only">Name</span>
            <input
              aria-label="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#3AAFA9]"
            />
          </label>

          <label className="block">
            <span className="sr-only">Email</span>
            <input
              aria-label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#3AAFA9]"
            />
          </label>

          <label className="block">
            <span className="sr-only">Password</span>
            <input
              aria-label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#3AAFA9]"
            />
          </label>

          <button
            type="submit"
            className="w-full bg-[#3AAFA9] text-white px-4 py-3 rounded-lg hover:bg-[#2B7A78] transition-colors"
          >
            Create account
          </button>
        </form>
      </div>
    </div>
  );
}
