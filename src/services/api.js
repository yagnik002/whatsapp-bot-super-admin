import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('superAdminToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('superAdminToken')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// Auth
export const login = (email, password) =>
  api.post('/auth/login', { email, password })

// Stores
export const getAllStores = () => api.get('/admin/stores')
export const getStore = (storeId) => api.get(`/store/${storeId}`)
export const updateStore = (storeId, data) => api.put(`/store/${storeId}`, data)
export const enableStoreBot = (storeId, phone) =>
  api.post(`/store/${storeId}/enable-bot`, { whatsAppPhoneNumber: phone })
export const disableStoreBot = (storeId) =>
  api.post(`/store/${storeId}/disable-bot`)

// Users (admin-level)
export const getAllUsers = () => api.get('/admin/users')
export const getStoreUsers = (storeId) => api.get(`/store/${storeId}/users`)
export const addStoreUser = (storeId, data) => api.post(`/store/${storeId}/users`, data)
export const removeStoreUser = (storeId, userId) =>
  api.delete(`/store/${storeId}/users/${userId}`)

// Transactions / Invoices
export const getAllTransactions = () => api.get('/admin/transactions')
export const getStoreInvoices = (storeId) => api.get(`/invoice?storeId=${storeId}`)

// Reports
export const getSystemReport = () => api.get('/admin/reports')
export const getRevenueReport = (from, to) =>
  api.get(`/admin/reports/revenue?from=${from}&to=${to}`)

// Monitoring
export const getSystemHealth = () => api.get('/admin/health')
export const getApiStats = () => api.get('/admin/stats')

// Settings
export const getSystemSettings = () => api.get('/admin/settings')
export const updateSystemSettings = (data) => api.put('/admin/settings', data)

export default api
