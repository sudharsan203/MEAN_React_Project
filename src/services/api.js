import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Request interceptor to add token to headers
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  addAddress: (address) => api.post('/auth/address', { address }),
  getAddresses: () => api.get('/auth/addresses'),
  deleteAddress: (id) => api.delete(`/auth/address/${id}`),
};

// Mobile API
export const mobileAPI = {
  getAll: (params) => api.get('/mobiles', { params }),
  getById: (id) => api.get(`/mobiles/${id}`),
  create: (data) => api.post('/mobiles', data),
  update: (id, data) => api.put(`/mobiles/${id}`, data),
  delete: (id) => api.delete(`/mobiles/${id}`),
};

// Cart API
export const cartAPI = {
  getCart: () => api.get('/cart'),
  addItem: (data) => api.post('/cart/add', data),
  updateItem: (mobileId, quantity) => api.put('/cart/update', { mobileId, quantity }),
  removeItem: (mobileId) => api.delete(`/cart/remove/${mobileId}`),
  clearCart: () => api.delete('/cart/clear'),
};

// Order API
export const orderAPI = {
  getOrders: (params) => api.get('/orders/my-orders', { params }),
  getById: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders/place', data),
  updateStatus: (id, status) => api.put(`/orders/${id}`, { status }),
};

// Admin APIs
export const adminAPI = {
  users: {
    getAll: (params) => api.get('/admin/users', { params }),
    getById: (id) => api.get(`/admin/users/${id}`),
    update: (id, data) => api.put(`/admin/users/${id}`, data),
    delete: (id) => api.delete(`/admin/users/${id}`),
  },
  mobiles: {
    getAll: (params) => api.get('/admin/mobiles', { params }),
    getById: (id) => api.get(`/admin/mobiles/${id}`),
      create: (data) => api.post('/admin/mobiles/add', data),
      update: (id, data) => api.put(`/admin/mobiles/update/${id}`, data),
    delete: (id) => api.delete(`/admin/mobiles/delete/${id}`),
  },
  orders: {
    getAll: (params) => api.get('/admin/orders', { params }),
    getById: (id) => api.get(`/admin/orders/${id}`),
    updateStatus: (id, status) => api.put(`/admin/orders/${id}`, { status }),
    delete: (id) => api.delete(`/admin/orders/${id}`),
  },
};

export default api;
