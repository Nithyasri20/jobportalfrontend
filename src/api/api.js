import axios from 'axios';

// Create an axios instance with default config
const api = axios.create({
  baseURL: 'https://jobportalbackend-pwzg.onrender.com/api', // Point to your backend server
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true // Enable sending cookies with requests
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Ensure the URL starts with a slash
    if (config.url && !config.url.startsWith('/')) {
      config.url = `/${config.url}`;
    }
    
    // Log the request for debugging
    const fullUrl = config.baseURL 
      ? `${config.baseURL}${config.url}`
      : `${window.location.origin}${config.url}`;
      
    console.log(`API Request: ${config.method.toUpperCase()} ${fullUrl}`, config.data || '');
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Add a response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', {
      url: error.config?.url,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    return Promise.reject(error);
  }
);

// Recruiter API endpoints
export const recruiterApi = {
  // Jobs
  getJobs: () => api.get('/recruiter/jobs'),
  getJob: (id) => api.get(`/recruiter/jobs/${id}`),
  createJob: (data) => api.post('/recruiter/jobs', data),
  updateJob: (id, data) => api.put(`/recruiter/jobs/${id}`, data),
  deleteJob: (id) => api.delete(`/recruiter/jobs/${id}`),
  
  // Applications
  getApplications: () => api.get('/recruiter/applications'),
  getApplication: (id) => api.get(`/recruiter/applications/${id}`),
  updateApplicationStatus: (id, status) => 
    api.patch(`/recruiter/applications/${id}/status`, { status }),
};

export default api;
