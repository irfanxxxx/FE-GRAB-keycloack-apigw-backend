# Sentry Setup Guide

## Overview

Sentry is integrated for error tracking, performance monitoring, and session replay in production.

## Installation

Sentry packages are already installed:
```bash
npm install @sentry/react @sentry/tracing
```

## Configuration

### 1. Get Your Sentry DSN

1. Go to [sentry.io](https://sentry.io)
2. Create a new React project
3. Copy your DSN (looks like: `https://key@sentry.io/projectid`)

### 2. Add to Environment Variables

Add your DSN to `.env.production`:

```
VITE_SENTRY_DSN=https://your-key@sentry.io/your-project-id
```

Or for development testing:

```
# .env.development
VITE_SENTRY_DSN=https://your-key@sentry.io/your-project-id
```

### 3. Verify Installation

- Sentry initializes automatically in `src/main.tsx`
- Check console for: `✅ Sentry initialized for production environment`
- If no DSN: `⚠️ Sentry DSN not configured. Error tracking disabled.`

---

## Usage

### Automatic Error Tracking

Errors are automatically captured by Sentry:

```tsx
export default function MyComponent() {
  const handleClick = () => {
    throw new Error('Something went wrong!')  // ✅ Automatically caught
  }

  return <button onClick={handleClick}>Click me</button>
}
```

### Manual Error Tracking

Use the `useSentryTracking` hook:

```tsx
import { useSentryTracking } from '@/hooks/useSentryTracking'

export default function LoginPage() {
  const { captureException, setUserContext, addBreadcrumb } = useSentryTracking()

  const handleLogin = async (email: string, password: string) => {
    try {
      addBreadcrumb('Login attempt started', 'auth')
      const { user } = await loginService.login(email, password)
      
      // Track logged-in user
      setUserContext({ id: user.id, email: user.email })
      addBreadcrumb('Login successful', 'auth', 'info')
    } catch (error) {
      addBreadcrumb('Login failed', 'auth', 'error')
      captureException(error as Error, {
        tags: { section: 'auth' },
        extra: { email },
      })
    }
  }

  return (
    <form onSubmit={(e) => {
      e.preventDefault()
      // ... handle login
    }}>
      {/* Form fields */}
    </form>
  )
}
```

### Track Important Events

```tsx
import { useSentryTracking } from '@/hooks/useSentryTracking'

export function useDashboardPresenter() {
  const { captureMessage, addBreadcrumb } = useSentryTracking()

  const handleDeleteUser = async (userId: string) => {
    try {
      addBreadcrumb(`Deleting user ${userId}`, 'user_action')
      await userService.delete(userId)
      captureMessage(`User ${userId} deleted successfully`, 'info')
    } catch (error) {
      captureMessage(`Failed to delete user ${userId}`, 'error')
      throw error
    }
  }

  return { handleDeleteUser }
}
```

### Set User Context

Track which user encountered an error:

```tsx
import { useSentryTracking } from '@/hooks/useSentryTracking'
import useAuthStore from '@/store/useAuthStore'

export function useAuthInitializer() {
  const { setUserContext, clearUserContext } = useSentryTracking()
  const user = useAuthStore(s => s.user)
  const logout = useAuthStore(s => s.logout)

  useEffect(() => {
    if (user) {
      // Track logged-in user for error context
      setUserContext({
        id: user.id,
        email: user.email,
        name: user.name,
      })
    } else {
      clearUserContext()
    }
  }, [user])
}
```

---

## API Reference

### `useSentryTracking()`

```tsx
const {
  captureException,    // Capture errors
  captureMessage,      // Capture messages
  setUserContext,      // Set who's logged in
  clearUserContext,    // Clear user on logout
  addBreadcrumb,       // Track user actions
} = useSentryTracking()
```

#### `captureException(error, context?)`
```tsx
captureException(error, {
  tags: { section: 'dashboard', action: 'delete' },
  extra: { userId: '123' },
})
```

#### `captureMessage(message, level?, context?)`
```tsx
captureMessage('Critical operation completed', 'info', {
  tags: { section: 'reporting' },
})
```

#### `setUserContext(user)`
```tsx
setUserContext({
  id: '123',
  email: 'user@example.com',
  name: 'John Doe',
})
```

#### `addBreadcrumb(message, category, level?)`
```tsx
addBreadcrumb('Navigation to dashboard', 'navigation', 'info')
addBreadcrumb('API call failed', 'http', 'error')
addBreadcrumb('User clicked delete', 'user-action', 'debug')
```

---

## What Gets Tracked

### Automatic
- ✅ Uncaught exceptions
- ✅ Console errors
- ✅ Network requests (performance)
- ✅ React Router navigation
- ✅ Session replays (with sensitive data masked)
- ✅ Page load performance

### Manual (via `useSentryTracking()`)
- ✅ Custom errors
- ✅ Important events
- ✅ User context
- ✅ Breadcrumbs (audit trail)

---

## Performance & Sampling

```typescript
// In src/config/sentry.ts
tracesSampleRate: environment === 'production' ? 0.1 : 1.0
// ^ 10% of transactions in production, 100% in dev
```

Adjust sampling rates based on your volume:
- **Development**: 1.0 (100% - see everything)
- **Production**: 0.1 (10% - reduce noise)

---

## Session Replay

Sentry automatically records user sessions with:
- ✅ Session video (masked sensitive data)
- ✅ All errors linked to exact moment in session
- ✅ 100% replay rate for errors

Disable if needed:
```ts
// src/config/sentry.ts
replaysSessionSampleRate: 0.1,      // 10% of all sessions
replaysOnErrorSampleRate: 1.0,      // 100% of sessions with errors
```

---

## Best Practices

✅ **Do:**
- Set user context on login
- Clear user context on logout
- Add breadcrumbs for critical operations
- Use meaningful error messages
- Tag errors with context (section, action)
- Capture errors in try-catch blocks

❌ **Don't:**
- Capture every small event (use breadcrumbs instead)
- Include sensitive data (passwords, tokens)
- Log PII without consent
- Spam Sentry with high-volume events

---

## Debugging in Development

Sentry logs are enabled in dev mode:

```bash
# See Sentry initialization
npm run dev
# Look for: ✅ Sentry initialized for development environment
```

Test error capture:

```tsx
// Test component
export function TestSentry() {
  const { captureException } = useSentryTracking()

  return (
    <button onClick={() => {
      try {
        throw new Error('Test error for Sentry')
      } catch (error) {
        captureException(error as Error)
      }
    }}>
      Trigger Test Error
    </button>
  )
}
```

---

## Disabling Sentry

If no DSN is provided, Sentry is disabled automatically:

```bash
# This will not initialize Sentry
VITE_SENTRY_DSN=
```

Check `src/config/sentry.ts` for the condition.

---

## Links

- [Sentry Documentation](https://docs.sentry.io/product/releases/health/)
- [React Integration](https://docs.sentry.io/platforms/javascript/guides/react/)
- [Performance Monitoring](https://docs.sentry.io/product/performance/)
- [Session Replay](https://docs.sentry.io/product/session-replay/)

