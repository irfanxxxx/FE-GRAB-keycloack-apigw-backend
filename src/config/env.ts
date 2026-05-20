/**
 * Environment Configuration
 * Access all environment variables with type safety
 */

const normalizeEnv = (value: string | undefined, fallback: string) =>
  value && value !== 'undefined' ? value : fallback

export const ENV = {
  // API
  API_BASE_URL: normalizeEnv(import.meta.env.VITE_API_BASE_URL, 'https://api.example.com'),
  API_AUTH_KEYCLOAK: normalizeEnv(import.meta.env.VITE_AUTH_REALM, 'https://auth.example.com/realms/symphonia'),
  API_GRAB_BASE_URL: normalizeEnv(import.meta.env.VITE_API_GRAB_BASE_URL, 'http://localhost:1111/symphonia/api/grab/v1'),
  // API_GRAB_BASE_URL: normalizeEnv(import.meta.env.VITE_API_GRAB_BASE_URL, 'http://localhost:8080/api/grab/v1'),
  KEYCLOAK_CLIENT_ID: normalizeEnv(import.meta.env.VITE_KEYCLOAK_CLIENT_ID, 'symphonia-web'),

  // App Info
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Grab Upload Csv Tool',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',

  // Logging
  LOG_LEVEL: (import.meta.env.VITE_LOG_LEVEL || 'info') as 'debug' | 'info' | 'warn' | 'error',

  // Features
  ENABLE_MOCKS: import.meta.env.VITE_ENABLE_MOCKS === 'true',

  // Environment
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
}

// Log current environment on app load
if (ENV.isDevelopment) {
  console.debug('🚀 Environment:', {
    APP_NAME: ENV.APP_NAME,
    APP_VERSION: ENV.APP_VERSION,
    API_BASE_URL: ENV.API_BASE_URL,
    LOG_LEVEL: ENV.LOG_LEVEL,
    ENABLE_MOCKS: ENV.ENABLE_MOCKS,
  })
}

