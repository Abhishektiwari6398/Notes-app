import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1', // Update if backend port differs
  withCredentials: true, // For cookies (JWT)
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    throw error;
  }
);

export default api;