import * as Sentry from '@sentry/react'

/**
 * Hook for manual error and event tracking with Sentry
 * Use this to manually capture errors, messages, and set user context
 */
export function useSentryTracking() {
  /**
   * Capture an exception
   * @example
   * const { captureException } = useSentryTracking()
   * try {
   *   await fetchData()
   * } catch (error) {
   *   captureException(error, { tags: { section: 'dashboard' } })
   * }
   */
  const captureException = (error: Error, context?: Record<string, any>) => {
    Sentry.captureException(error, {
      tags: context?.tags || {},
      extra: context?.extra || {},
    })
  }

  /**
   * Capture a message
   * @example
   * const { captureMessage } = useSentryTracking()
   * captureMessage('User clicked delete button', 'info', { userId: '123' })
   */
  const captureMessage = (
    message: string,
    level: 'fatal' | 'error' | 'warning' | 'info' | 'debug' = 'info',
    context?: Record<string, any>
  ) => {
    Sentry.captureMessage(message, {
      level,
      tags: context?.tags || {},
      extra: context?.extra || {},
    })
  }

  /**
   * Set user context
   * @example
   * const { setUserContext } = useSentryTracking()
   * setUserContext({ id: '123', email: 'user@example.com' })
   */
  const setUserContext = (user: { id: string; email?: string; name?: string }) => {
    Sentry.setUser({
      id: user.id,
      email: user.email,
      username: user.name,
    })
  }

  /**
   * Clear user context (e.g., on logout)
   */
  const clearUserContext = () => {
    Sentry.setUser(null)
  }

  /**
   * Add breadcrumb for tracking user actions
   * @example
   * const { addBreadcrumb } = useSentryTracking()
   * addBreadcrumb('User navigated to /dashboard', 'navigation')
   */
  const addBreadcrumb = (message: string, category: string, level: 'fatal' | 'error' | 'warning' | 'info' | 'debug' = 'info') => {
    Sentry.addBreadcrumb({
      message,
      category,
      level,
    })
  }

  return {
    captureException,
    captureMessage,
    setUserContext,
    clearUserContext,
    addBreadcrumb,
  }
}

