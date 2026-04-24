/**
 * Environment Configuration
 * Access all environment variables with type safety
 */

// export const ENV = {
//   // API
//   API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'localhost:8080',
//   API_AUTH_KEYCLOAK: import.meta.env.VITE_AUTH_REALM || 'https://auth.example.com/realms/symphonia',
//   // API_GRAB_BASE_URL: import.meta.env.VITE_API_GRAB_BASE_URL || `${API_BASE_URL}/api/grab/v1`,
  
// API_GRAB_BASE_URL:import.meta.env.VITE_API_GRAB_BASE_URL ??`${API_BASE_URL.replace(/\/$/, '')}/api/grab/v1`,

//   KEYCLOAK_CLIENT_ID: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'symphonia-client',

//   // App Info
//   APP_NAME: import.meta.env.VITE_APP_NAME || 'Grab Upload Csv Tool',
//   APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',

//   // Logging
//   LOG_LEVEL: (import.meta.env.VITE_LOG_LEVEL || 'info') as 'debug' | 'info' | 'warn' | 'error',

//   // Features
//   ENABLE_MOCKS: import.meta.env.VITE_ENABLE_MOCKS === 'true',

//   // Environment
//   isDevelopment: import.meta.env.DEV,
//   isProduction: import.meta.env.PROD,
// }

export const ENV = {
  // Base API
  // API_BASE_URL: import.meta.env.VITE_API_BASE_URL ??'http://localhost:8080',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'localhost:8080',

  // Grab API
  API_GRAB_BASE_URL:import.meta.env.VITE_API_GRAB_BASE_URL ??`${(import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080').replace(/\/$/, '')}/api/grab/v1`,

  // Auth (Keycloak)
  API_AUTH_KEYCLOAK:import.meta.env.VITE_AUTH_REALM ??'https://auth.example.com/realms/symphonia',

  KEYCLOAK_CLIENT_ID:import.meta.env.VITE_KEYCLOAK_CLIENT_ID ??'symphonia-client',

  // App Info
  APP_NAME: import.meta.env.VITE_APP_NAME ??'Grab Upload Csv Tool',

  APP_VERSION:
    import.meta.env.VITE_APP_VERSION ??
    '1.0.0',

  // Logging
  LOG_LEVEL:
    (import.meta.env.VITE_LOG_LEVEL ?? 'info') as
      | 'debug'
      | 'info'
      | 'warn'
      | 'error',

  // Features
  ENABLE_MOCKS:
    import.meta.env.VITE_ENABLE_MOCKS === 'true',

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

