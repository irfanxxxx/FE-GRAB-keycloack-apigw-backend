# Environment Configuration Guide

## Overview

This project uses environment-specific configuration for development and production environments.

## Environment Files

```
.env                    ← Shared variables (committed)
.env.development        ← Dev-specific variables (committed)
.env.production         ← Production variables (committed)
.env.local              ← Local overrides (NOT committed)
.env.local.example      ← Template for .env.local
```

## Variables

### `.env` (Shared - All Environments)
```
VITE_APP_NAME=Symphonia
VITE_APP_VERSION=1.0.0
```

### `.env.development` (Development)
```
VITE_API_BASE_URL=http://localhost:3000
VITE_LOG_LEVEL=debug
VITE_ENABLE_MOCKS=true
```

### `.env.production` (Production)
```
VITE_API_BASE_URL=https://api.symphonia.com
VITE_LOG_LEVEL=error
VITE_ENABLE_MOCKS=false
```

## Running Commands

### Development
```bash
# Start dev server (uses .env.development)
npm run dev

# Preview production build locally (uses .env.production)
npm run dev:prod

# Build for production
npm run build
```

### Production
```bash
# Build for production (uses .env.production)
npm run build:production

# Preview production build
npm run preview
```

## Local Overrides

For local testing, create `.env.local`:

```bash
# Copy template
cp .env.local.example .env.local

# Edit .env.local (never committed)
VITE_API_BASE_URL=http://localhost:8000
```

**Priority order:**
1. `.env.local` (highest, local machine only)
2. `.env.{MODE}` (development or production)
3. `.env` (lowest, shared)

## Accessing Variables in Code

Use the centralized config:

```tsx
import { ENV } from '@/config/env'

console.log(ENV.API_BASE_URL)    // Get API URL
console.log(ENV.APP_NAME)        // Get app name
console.log(ENV.isDevelopment)   // Check if dev
console.log(ENV.isProduction)    // Check if prod
```

Or directly access:

```tsx
const apiUrl = import.meta.env.VITE_API_BASE_URL
const isDev = import.meta.env.DEV
```

## Type-Safe Variables

All environment variables are typed in `src/config/env.ts`.

Add new variables:

```ts
// src/config/env.ts
export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
  MY_NEW_VAR: import.meta.env.VITE_MY_NEW_VAR || 'default',
}
```

Then add to `.env` files:

```
VITE_MY_NEW_VAR=my_value
```

## Tips

✅ **Do:**
- Prefix with `VITE_` (Vite requires this)
- Use `.env.local` for personal secrets
- Commit `.env` and `.env.{MODE}`
- Check `import.meta.env.DEV` for conditional logic

❌ **Don't:**
- Commit `.env.local`
- Put secrets in committed files
- Use unprefixed variables (won't work in Vite)
- Hardcode API URLs in components

## Common Variables by Use Case

| Use Case | Variable | Dev | Prod |
|----------|----------|-----|------|
| API URL | `VITE_API_BASE_URL` | `localhost:3000` | `api.production.com` |
| Log Level | `VITE_LOG_LEVEL` | `debug` | `error` |
| Mock Data | `VITE_ENABLE_MOCKS` | `true` | `false` |
| Analytics | `VITE_GA_ID` | `` | `UA-123456789` |
| Feature Flags | `VITE_BETA_FEATURES` | `true` | `false` |

