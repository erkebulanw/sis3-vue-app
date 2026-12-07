import axios from 'axios'
import { token } from '../stores/auth'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  if (token.value) config.headers.Authorization = `Bearer ${token.value}`
  return config
})

export default api