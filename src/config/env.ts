/**
 * Environment Configuration
 * Access all environment variables with type safety
 */

export const ENV = {
  // API
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',

  // App Info
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Symphonia',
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

