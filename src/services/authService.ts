import {apiKeycloak} from './api'
import {ENV} from "../config/env.ts";

export interface AuthResponse {
  user: { id: string; email: string; name: string }
  token: string
  refreshToken: string
}

// Keycloak token endpoint response shape
interface KeycloakTokenResponse {
  access_token: string
  refresh_token: string
  id_token: string
  token_type: string
  expires_in: number
  refresh_expires_in: number
  scope: string
}

// Decode JWT payload (without verification — verification is done server-side)
const decodeJwtPayload = (token: string): Record<string, unknown> => {
  const base64Url = token.split('.')[1]
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split('')
      .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
      .join('')
  )
  return JSON.parse(jsonPayload)
}

// Map Keycloak token response → AuthResponse
const mapKeycloakResponse = (keycloakData: KeycloakTokenResponse): AuthResponse => {
  const payload = decodeJwtPayload(keycloakData.access_token)
  return {
    user: {
      id: (payload.sub as string) || '',
      email: (payload.email as string) || '',
      name: (payload.name as string) || (payload.preferred_username as string) || '',
    },
    token: keycloakData.access_token,
    refreshToken: keycloakData.refresh_token,
  }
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

  // Convert ArrayBuffer to base64url
  const hashArray = new Uint8Array(hash)
  let binary = ''
  for (let i = 0; i < hashArray.length; i++) {
    binary += String.fromCharCode(hashArray[i])
  }

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

const KEYCLOAK_CLIENT_ID = ENV.KEYCLOAK_CLIENT_ID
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
      scope: 'openid profile email offline_access',
      redirect_uri: REDIRECT_URI,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    })

    window.location.href = `${ENV.API_AUTH_KEYCLOAK}/protocol/openid-connect/auth?${params.toString()}`
  },

  async exchangeCode(code: string): Promise<AuthResponse> {
    // Retrieve code_verifier from sessionStorage
    const codeVerifier = sessionStorage.getItem('pkce_code_verifier')
    if (!codeVerifier) {
      throw new Error('PKCE code verifier not found')
    }

    // Keycloak token endpoint requires application/x-www-form-urlencoded
    const params = new URLSearchParams({
      client_id: KEYCLOAK_CLIENT_ID,
      grant_type: 'authorization_code',
      code,
      redirect_uri: REDIRECT_URI,
      code_verifier: codeVerifier,
    })

    const { data } = await apiKeycloak.post<KeycloakTokenResponse>(
      '/protocol/openid-connect/token',
      params.toString(),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    )

    // Clear code_verifier from sessionStorage
    sessionStorage.removeItem('pkce_code_verifier')

    return mapKeycloakResponse(data)
  },




async logout(): Promise<void> {
  // const redirectUri = `${window.location.origin}/login`
  const loginUrl = `http://localhost:5173/login`
  // const logoutUrl = `${ENV.API_AUTH_KEYCLOAK}/protocol/openid-connect/logout?post_logout_redirect_uri=${encodeURIComponent(redirectUri)}`
  localStorage.clear()
  window.location.href = loginUrl
},


  async refreshToken(refreshToken: string): Promise<AuthResponse> {
    const params = new URLSearchParams({
      client_id: KEYCLOAK_CLIENT_ID,
      grant_type: 'refresh_token',
      refresh_token: refreshToken,
    })

    const { data } = await apiKeycloak.post<KeycloakTokenResponse>(
      '/protocol/openid-connect/token',
      params.toString(),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    )
    return mapKeycloakResponse(data)
  },
}

export default authService

