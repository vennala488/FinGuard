import axios from 'axios'
const api = axios.create({ baseURL: 'http://localhost:8000', timeout: 30000 })
export const fetchOverview = () => api.get('/api/analytics/overview').then(r => r.data)
export const fetchMetrics = () => api.get('/api/metrics').then(r => r.data)
export const fetchTransactions = () => api.get('/api/transactions/stream').then(r => r.data)
export const fetchChartData = () => api.get('/api/analytics/chart-data').then(r => r.data)
export const predictTransaction = (data) => api.post('/api/predict', data).then(r => r.data)
export const trainModel = () => api.post('/api/train').then(r => r.data)
export default api
