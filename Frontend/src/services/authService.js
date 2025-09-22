import axios from 'axios';

const API_URL = 'http://localhost:3001/api/auth';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const authService = {
  register: (userData) => api.post('/register', userData),
  login: (userData) => api.post('/login', userData),
  getProfile: () => api.get('/profile'),
};

export default authService;
