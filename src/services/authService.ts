import {apiKeycloak} from './api'
import {ENV} from "../config/env.ts";

export interface AuthResponse {
  user: { id: string; email: string; name: string }
  token: string
  refreshToken: string
}

// PKCE utilities
const generateCodeVerifier = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~'
  let codeVerifier = ''
  for (let i = 0; i < 128; i++) {
    codeVerifier += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return codeVerifier
}

const generateCodeChallenge = async (verifier: string): Promise<string> => {
  const encoder = new TextEncoder()
  const data = encoder.encode(verifier)
  const hash = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hash))
  const hashString = String.fromCharCode(...hashArray)
  return btoa(hashString)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

const KEYCLOAK_CLIENT_ID = import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'symphonia-client'
const REDIRECT_URI = `${window.location.origin}/auth/callback`

const authService = {

  async loginWithKeyloak(): Promise<void> {
    // Generate PKCE pair
    const codeVerifier = generateCodeVerifier()
    const codeChallenge = await generateCodeChallenge(codeVerifier)

    // Store code_verifier in sessionStorage
    sessionStorage.setItem('pkce_code_verifier', codeVerifier)

    // Build authorization URL
    const params = new URLSearchParams({
      client_id: KEYCLOAK_CLIENT_ID,
      response_type: 'code',
      scope: 'openid profile email',
      redirect_uri: REDIRECT_URI,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    })

    window.location.href = `${ENV.API_AUTH_KEYLOAK}/protocol/openid-connect/auth?${params.toString()}`
  },

  async exchangeCode(code: string): Promise<AuthResponse> {
    // Retrieve code_verifier from sessionStorage
    const codeVerifier = sessionStorage.getItem('pkce_code_verifier')
    if (!codeVerifier) {
      throw new Error('PKCE code verifier not found')
    }

    const { data } = await apiKeycloak.post<AuthResponse>('/protocol/openid-connect/token', {
      client_id: KEYCLOAK_CLIENT_ID,
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
      code_verifier: codeVerifier,
    })

    // Clear code_verifier from sessionStorage
    sessionStorage.removeItem('pkce_code_verifier')

    return data
  },

  async logout(): Promise<void> {
    await apiKeycloak.post('/auth/logout')
  },

  async refreshToken(refreshToken: string): Promise<Pick<AuthResponse, 'token'>> {
    const { data } = await apiKeycloak.post<Pick<AuthResponse, 'token'>>('/protocol/openid-connect/token', { refreshToken })
    return data
  },
}

export default authService

