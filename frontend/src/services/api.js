import axios from 'axios';
import toast from 'react-hot-toast';

// Determine API base URL
const getBaseURL = () => {
  // Check if we're in development by looking at window location
  const isDevelopment = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  
  // In development, use explicit backend URL
  if (isDevelopment) {
    return 'http://localhost:5000/api';
  }
  // In production, use relative path
  return '/api';
};

const api = axios.create({ 
  baseURL: getBaseURL(),
  withCredentials: true
});

// Request interceptor - attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  // Log request in development (localhost)
  const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  if (isDev) {
    console.log('API Request:', {
      method: config.method,
      url: config.url,
      baseURL: config.baseURL,
      hasToken: !!token
    });
  }
  return config;
}, (error) => {
  console.error('Request Error:', error);
  return Promise.reject(error);
});

// response interceptor to attempt refresh on 401
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (res) => {
    // Log successful response in development
    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isDev) {
      console.log('API Response:', {
        status: res.status,
        url: res.config.url,
        data: res.data
      });
    }
    return res;
  },
  async (err) => {
    // Log error in development
    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    if (isDev) {
      console.error('API Error:', {
        status: err.response?.status,
        message: err.response?.data?.message,
        url: err.config?.url,
        error: err.message
      });
    }

    const originalRequest = err.config;
    
    // Handle 401 - try to refresh token
    if (err.response && err.response.status === 401 && !originalRequest._retry) {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        // no refresh token, redirect to login
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(err);
      }

      if (isRefreshing) {
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = 'Bearer ' + token;
            return api(originalRequest);
          })
          .catch((e) => Promise.reject(e));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
        const refreshURL = isDev 
          ? 'http://localhost:5000/api/auth/refresh'
          : '/api/auth/refresh';
        const resp = await axios.post(refreshURL, { token: refreshToken });
        const newToken = resp.data.accessToken;
        localStorage.setItem('accessToken', newToken);
        api.defaults.headers.common['Authorization'] = 'Bearer ' + newToken;
        processQueue(null, newToken);
        return api(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    // Show toast for errors
    if (err.response?.data?.message) {
      toast.error(err.response.data.message);
    } else if (err.message) {
      toast.error(err.message);
    } else {
      toast.error('An error occurred. Please try again.');
    }
    
    return Promise.reject(err);
  }
);

export default api;
