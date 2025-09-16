import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
};

// Loan Application API
export const loanAPI = {
  createApplication: (applicationData) => api.post('/applicant/applications', applicationData),
  updateApplication: (id, applicationData) => api.put(`/applicant/applications/${id}`, applicationData),
  submitApplication: (id) => api.post(`/applicant/applications/${id}/submit`),
  getMyApplications: () => api.get('/applicant/applications'),
  getApplication: (id) => api.get(`/applicant/applications/${id}`),
  getApplicationHistory: (id) => api.get(`/applicant/applications/${id}/history`),
};

// Maker API
export const makerAPI = {
  getPendingApplications: () => api.get('/maker/applications'),
  getApplication: (id) => api.get(`/maker/applications/${id}`),
  verifyAndForward: (id, notes) => api.post(`/maker/applications/${id}/verify`, { notes }),
  rejectApplication: (id, reason) => api.post(`/maker/applications/${id}/reject`, { reason }),
  returnToApplicant: (id, notes) => api.post(`/maker/applications/${id}/return`, { notes }),
  getApplicationHistory: (id) => api.get(`/maker/applications/${id}/history`),
};

// Checker API
export const checkerAPI = {
  getPendingApplications: () => api.get('/checker/applications'),
  getApplication: (id) => api.get(`/checker/applications/${id}`),
  approveApplication: (id, notes) => api.post(`/checker/applications/${id}/approve`, { notes }),
  rejectApplication: (id, reason) => api.post(`/checker/applications/${id}/reject`, { reason }),
  returnToMaker: (id, notes) => api.post(`/checker/applications/${id}/return`, { notes }),
  getApplicationHistory: (id) => api.get(`/checker/applications/${id}/history`),
};

// Document API
export const documentAPI = {
  uploadDocument: (applicationId, file, documentType) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);
    
    return api.post(`/documents/upload/${applicationId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  getDocumentsByApplication: (applicationId) => api.get(`/documents/application/${applicationId}`),
  getDocument: (id) => api.get(`/documents/${id}`),
  downloadDocument: (id) => api.get(`/documents/${id}/download`, { responseType: 'blob' }),
  deleteDocument: (id) => api.delete(`/documents/${id}`),
  verifyDocument: (id, isVerified, verificationNotes) => 
    api.post(`/documents/${id}/verify`, { isVerified, verificationNotes }),
};

export default api;
