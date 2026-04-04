import api from './api'

export interface AuthResponse {
  user: { id: string; email: string; name: string }
  token: string
  refreshToken: string
}

const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', { email, password })
    return data
  },

  async loginWithGoogle(): Promise<void> {
    window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/google`
  },

  async exchangeCode(code: string): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/callback', { code })
    return data
  },

  async logout(): Promise<void> {
    await api.post('/auth/logout')
  },

  async refreshToken(refreshToken: string): Promise<Pick<AuthResponse, 'token'>> {
    const { data } = await api.post<Pick<AuthResponse, 'token'>>('/auth/refresh', { refreshToken })
    return data
  },
}

export default authService

