import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('farma_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — handle auth errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('farma_token');
      localStorage.removeItem('farma_user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error);
  },
);

export default api;

// ── Service modules ──────────────────────
export const authService = {
  login: (data: { email: string; password: string }) => api.post('/auth/login', data),
  register: (data: any) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/profile'),
};

export const productsService = {
  getAll: (params?: any) => api.get('/products', { params }),
  getOne: (id: string) => api.get(`/products/${id}`),
  create: (data: any) => api.post('/products', data),
  update: (id: string, data: any) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  getLowStock: () => api.get('/products/low-stock'),
  getExpiringSoon: (days?: number) => api.get('/products/expiring-soon', { params: { days } }),
  getTopSelling: (limit?: number) => api.get('/products/top-selling', { params: { limit } }),
  getRelated: (id: string) => api.get(`/products/${id}/related`),
};

export const categoriesService = {
  getAll: () => api.get('/categories'),
  create: (data: any) => api.post('/categories', data),
  update: (id: string, data: any) => api.put(`/categories/${id}`, data),
  delete: (id: string) => api.delete(`/categories/${id}`),
};

export const suppliersService = {
  getAll: () => api.get('/suppliers'),
  create: (data: any) => api.post('/suppliers', data),
  update: (id: string, data: any) => api.put(`/suppliers/${id}`, data),
  delete: (id: string) => api.delete(`/suppliers/${id}`),
};

export const salesService = {
  getAll: (params?: any) => api.get('/sales', { params }),
  getOne: (id: string) => api.get(`/sales/${id}`),
  create: (data: any) => api.post('/sales', data),
  cancel: (id: string) => api.delete(`/sales/${id}/cancel`),
  getDailySummary: (date?: string) => api.get('/sales/daily-summary', { params: { date } }),
};

export const inventoryService = {
  getMovements: (params?: any) => api.get('/inventory/movements', { params }),
  getProductHistory: (productId: string) => api.get(`/inventory/history/${productId}`),
};

export const reportsService = {
  getDashboard: () => api.get('/reports/dashboard'),
  getSalesReport: (startDate: string, endDate: string) =>
    api.get('/reports/sales', { params: { startDate, endDate } }),
  getTopProducts: (params?: any) => api.get('/reports/top-products', { params }),
  getPaymentMethods: (params?: any) => api.get('/reports/payment-methods', { params }),
};

export const usersService = {
  getAll: (params?: any) => api.get('/users', { params }),
  getMe: () => api.get('/users/me'),
  updateMe: (data: any) => api.put('/users/me', data),
  update: (id: string, data: any) => api.put(`/users/${id}`, data),
  deactivate: (id: string) => api.delete(`/users/${id}`),
};

export const notificationsService = {
  getAll: (unreadOnly?: boolean) => api.get('/notifications', { params: { unread: unreadOnly } }),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markRead: (id: string) => api.put(`/notifications/${id}/read`),
  markAllRead: () => api.put('/notifications/mark-all-read'),
};

export const loyaltyService = {
  getPoints: () => api.get('/loyalty/points'),
  redeem: (points: number) => api.post('/loyalty/redeem', { points }),
};

export const promotionsService = {
  getAll: (activeOnly?: boolean) => api.get('/promotions', { params: { active: activeOnly } }),
  validateCode: (code: string) => api.get(`/promotions/validate/${code}`),
  create: (data: any) => api.post('/promotions', data),
  update: (id: string, data: any) => api.put(`/promotions/${id}`, data),
  delete: (id: string) => api.delete(`/promotions/${id}`),
};

export const returnsService = {
  getAll: (params?: any) => api.get('/returns', { params }),
  create: (data: any) => api.post('/returns', data),
  approve: (id: string) => api.put(`/returns/${id}/approve`),
  reject: (id: string) => api.put(`/returns/${id}/reject`),
};
