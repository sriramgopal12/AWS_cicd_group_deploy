import axios from 'axios';

// Base URL for all API requests
const BASE_URL = 'http://54.196.131.156:8080';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (if needed for authentication, etc.)
api.interceptors.request.use(
  (config) => {
    // Add any authentication tokens or headers here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor (if needed for global error handling)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Global error handling can be added here
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('un');
      localStorage.removeItem('role');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (credentials) => api.post('/check', credentials),
  register: (userData) => api.post('/register', userData),
};

export const coursesAPI = {
  getAll: () => api.get('/api/courses'),
  create: (courseData) => api.post('/api/courses', courseData),
  update: (id, courseData) => api.put(`/api/courses/${id}`, courseData),
  delete: (id) => api.delete(`/api/courses/${id}`),
};

export const materialsAPI = {
  getAll: () => api.get('/api/materials'),
  create: (materialData) => api.post('/api/materials', materialData),
  update: (id, materialData) => api.put(`/api/materials/${id}`, materialData),
  delete: (id) => api.delete(`/api/materials/${id}`),
};

export const assignmentsAPI = {
  getAll: () => api.get('/api/assignments'),
  create: (assignmentData) => api.post('/api/assignments', assignmentData),
  update: (id, assignmentData) => api.put(`/api/assignments/${id}`, assignmentData),
  delete: (id) => api.delete(`/api/assignments/${id}`),
};

export const evaluationsAPI = {
  getAll: () => api.get('/api/evaluations'),
  create: (evaluationData) => api.post('/api/evaluations', evaluationData),
  update: (id, evaluationData) => api.put(`/api/evaluations/${id}`, evaluationData),
  delete: (id) => api.delete(`/api/evaluations/${id}`),
};

// Export the configured axios instance for custom requests

export default api;



