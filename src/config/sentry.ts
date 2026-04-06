import * as Sentry from '@sentry/react'
import { BrowserTracing } from '@sentry/tracing'

export const initSentry = () => {
  const sentryDsn = import.meta.env.VITE_SENTRY_DSN
  const environment = import.meta.env.MODE

  // Only initialize if DSN is provided
  if (!sentryDsn) {
    console.warn('⚠️  Sentry DSN not configured. Error tracking disabled.')
    return
  }

  Sentry.init({
    dsn: sentryDsn,
    environment,
    integrations: [
      new BrowserTracing(),
      new Sentry.Replay({
        maskAllText: true,
        blockAllMedia: true,
      }),
    ],
    // Set tracesSampleRate to 1.0 to capture 100% of transactions for performance monitoring
    tracesSampleRate: environment === 'production' ? 0.1 : 1.0,
    // Set sample rate for error events
    sampleRate: 1.0,
    // Capture Replay for 10% of all sessions,
    // plus 100% of sessions with an error
    replaysSessionSampleRate: environment === 'production' ? 0.1 : 1.0,
    replaysOnErrorSampleRate: 1.0,
    // Set debug mode in development
    debug: import.meta.env.DEV,
  })

  console.log(`✅ Sentry initialized for ${environment} environment`)
}

export default Sentry

