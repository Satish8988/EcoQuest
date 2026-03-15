import axios from 'axios';

// Base API URL - points to our backend server
const API_BASE_URL = 'https://ecoquest-backend-sh3i.onrender.com/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to every request automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ecoquest_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired - clear storage and redirect to login
      localStorage.removeItem('ecoquest_user');
      localStorage.removeItem('ecoquest_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Auth API calls ───────────────────────────────────────────
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  signup: (data) => api.post('/auth/signup', data),
  getProfile: () => api.get('/auth/profile'),
};

// ─── Challenges API calls ─────────────────────────────────────
export const challengesAPI = {
  getAll: () => api.get('/challenges'),
  getOne: (id) => api.get(`/challenges/${id}`),
  submit: (id, data) => api.post(`/challenges/${id}/submit`, data),
  create: (data) => api.post('/challenges', data),
  approve: (id) => api.put(`/challenges/${id}/approve`),
  getPending: () => api.get('/challenges/pending'),
};

// ─── Modules API calls ────────────────────────────────────────
export const modulesAPI = {
  getAll: () => api.get('/modules'),
  getOne: (id) => api.get(`/modules/${id}`),
  create: (data) => api.post('/modules', data),
  submitQuiz: (id, data) => api.post(`/modules/${id}/quiz`, data),
};

// ─── Leaderboard API calls ────────────────────────────────────
export const leaderboardAPI = {
  getAll: () => api.get('/leaderboard'),
};

// ─── Users API calls ──────────────────────────────────────────
export const usersAPI = {
  getAll: () => api.get('/users'),
  getOne: (id) => api.get(`/users/${id}`),
  updateProfile: (data) => api.put('/users/profile', data),
};

export default api;