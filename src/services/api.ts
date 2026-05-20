import axios from 'axios'
import useAuthStore from '../store/useAuthStore'
import authService from './authService'
import { ENV } from '../config/env'

const apiKeycloak = axios.create({
    // baseURL:ENV.API_AUTH_KEYLOAK,
    baseURL: 'https://sso-dev.pli-indonesia.co.id/realms/PanenLestariIndonesia',
    timeout:10000
})

const api = axios.create({
  baseURL: ENV.API_BASE_URL,
  timeout: 432000, // 50 days in milliseconds
})

// REQUEST → auto-add token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token 
  if (token) config.headers.Authorization = `Bearer ${token}`
  config.headers['PLI-Timestamp'] = new Date().toISOString()
  return config
})

let isRefreshing = false
let refreshSubscribers: Array<(token: string) => void> = []
let refreshRejectors: Array<(error: unknown) => void> = []

const subscribeTokenRefresh = (
  resolve: (token: string) => void,
  reject: (error: unknown) => void
) => {
  refreshSubscribers.push(resolve)
  refreshRejectors.push(reject)
}

const onRefreshed = (token: string) => {
  refreshSubscribers.forEach((cb) => cb(token))
  refreshSubscribers = []
  refreshRejectors = []
}

const onRefreshFailed = (error: unknown) => {
  refreshRejectors.forEach((cb) => cb(error))
  refreshSubscribers = []
  refreshRejectors = []
}

const processLogout = () => {
  useAuthStore.getState().logout()
  window.location.href = '/login'
}

const isUnauthorizedError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    // 1. Jika server sukses mengirim status 401
    if (error.response?.status === 401) return true

    // 2. JIKA TERJADI ERR_FAILED / NETWORK ERROR (CORS BLOCK)
    // Browser memblokir pembacaan status, sehingga error.response kosong
    if (!error.response && error.request) {
      console.warn("Access Token expired, attempting silent refresh...")
      return true // Paksa bernilai true agar masuk ke alur refresh/logout
    }
  }
  return false
}


api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error?.config
    
    // Cek apakah error adalah 401
    const is401 = error.response?.status === 401 || isUnauthorizedError(error)

    if (is401) {
      // if this request has already been retried, it means the refresh token was accepted but the new access token was rejected (or refresh failed).
      // LOGOUT.
      if (originalRequest?._retry) {
        processLogout()
        return Promise.reject(error)
      }

      const { refreshToken } = useAuthStore.getState()

      // if not refreshToken, it means the user is already logged out or the refresh token was cleared, so we should just logout and not attempt to refresh.
      if (!refreshToken) {
        processLogout()
        return Promise.reject(error)
      }

      // refresh processes
      if (!isRefreshing) {
        isRefreshing = true
        originalRequest._retry = true //no lopping

        try {
          // call SERVICE REFRESH
          const { token: newToken, refreshToken: newRefreshToken } = await authService.refreshToken(refreshToken)
          
          useAuthStore.getState().updateToken(newToken, newRefreshToken)
          onRefreshed(newToken)
          
          originalRequest.headers.Authorization = `Bearer ${newToken}`//header
          return api(originalRequest)
        } catch (refreshError) {
          // if refresh process fails 
          onRefreshFailed(refreshError)
          processLogout() // logout
          return Promise.reject(refreshError)
        } finally {
          isRefreshing = false
        }
      } else {
        // if refresh is already in progress, queue the request until it's done
        return new Promise((resolve, reject) => {
          subscribeTokenRefresh((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            resolve(api(originalRequest))
          }, (err) => {
            reject(err) 
            // if the queued request fails, it will be caught by the catch block above and trigger logout if it's a 401 again (which means refresh token was also rejected or something went wrong in the retry)
          })
        })
      }
    }

    return Promise.reject(error)
  }
);




export { api, apiKeycloak }
export default api
