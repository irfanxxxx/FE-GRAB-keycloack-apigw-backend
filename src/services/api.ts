import axios from 'axios'
import useAuthStore from '../store/useAuthStore'
import { ENV } from '../config/env'

const apiKeycloak = axios.create({
    baseURL:ENV.API_AUTH_KEYLOAK,
    timeout:10000
})

const api = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 10000,
})

// REQUEST → auto-add token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// RESPONSE → handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export { api, apiKeycloak }
export default api
