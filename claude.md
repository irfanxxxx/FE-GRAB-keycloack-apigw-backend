# React Architecture Recap

## 1. Styling — Tailwind vs MUI

|           |Tailwind               |MUI                     |
|-----------|-----------------------|------------------------|
|Best for   |Custom UI, full control|Admin panels, dashboards|
|Speed      |Faster after week 1    |Faster out of the box   |
|Flexibility|High                   |Medium (fight overrides)|

**Best combo** → MUI for complex components + Tailwind for layout  
**Best choice for dashboard + forms** → `shadcn/ui` (Tailwind-based pre-built components)

-----

## 2. Designing Components

```jsx
// Small, single responsibility, reusable
function Card({ title, desc }) {
  return (
    <div className="border rounded-xl p-4 shadow">
      <h3 className="font-bold">{title}</h3>
      <p className="text-gray-500">{desc}</p>
    </div>
  )
}
```

**Rules:**

- One component = one responsibility
- Use props to make it reusable
- Use `children` for composition
- Use `useState` only for local interactivity

-----

## 3. Wiring Components in One Page

```jsx
// Data flows DOWN via props
// Events flow UP via callbacks
export default function HomePage() {
  const [cart, setCart] = useState([])

  return (
    <div>
      <Navbar cartCount={cart.length} />
      <ProductList onAddToCart={(item) => setCart([...cart, item])} />
      <Footer />
    </div>
  )
}
```

**Folder shape:**

```
Page Component
├── Navbar
├── Main Content
│   ├── Card
│   ├── Card
│   └── Card
└── Footer
```

-----

## 4. API Calls — Where to Fetch

|Situation                    |Where                            |
|-----------------------------|---------------------------------|
|On page load                 |`useEffect` with `[]`            |
|When a value changes         |`useEffect` with `[value]`       |
|On button click / form submit|Inside event handler             |
|Shared across components     |Parent component → pass via props|
|App-wide (auth, user)        |Zustand + `useEffect`            |

```jsx
// Standard pattern
useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/data")
      const data = await res.json()
      setData(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  fetchData()
}, [])
```

-----

## 5. Zustand — When to Use

```
useState + props  → 1–2 levels deep (simple)
Zustand           → 3+ levels deep, siblings sharing state,
                    auth/session, cart, survives component unmount
```

```js
// store/useAuthStore.js
import { create } from "zustand"
import { persist } from "zustand/middleware"

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,

      setAuth: (user, token, refreshToken) =>
        set({ user, token, refreshToken }),

      logout: () =>
        set({ user: null, token: null, refreshToken: null }),

      isLoggedIn: () => !!get().token,
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,       // ✅ persist
        token: state.token,     // ✅ persist
        refreshToken: state.refreshToken, // ✅ persist
        // loading, error → ❌ skip
      })
    }
  )
)
```

**Persist rules:**

|Store                |Persist?|
|---------------------|--------|
|Auth / token         |✅ Yes   |
|Cart items           |✅ Yes   |
|UI state (modal open)|❌ No    |
|Loading / error      |❌ No    |

-----

## 6. React = Android MVP Pattern

|Android              |React            |
|---------------------|-----------------|
|View (XML + Activity)|Component (JSX)  |
|Presenter            |Custom Hook      |
|Model                |Service file     |
|Interface contract   |Hook return value|

```
services/authService.js   → Model  (API calls)
hooks/useLoginPresenter.js → Presenter (logic)
pages/LoginPage.jsx        → View   (pure UI)
```

```jsx
// Presenter — logic only
export function useLoginPresenter() {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const login = useAuthStore(s => s.login)

  const onLoginClicked = async (email, password) => {
    try {
      setLoading(true)
      const { user, token } = await authService.login(email, password)
      login(user, token)
      navigate("/dashboard")
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { error, loading, onLoginClicked }
}

// View — UI only, zero logic
export default function LoginPage() {
  const { error, loading, onLoginClicked } = useLoginPresenter()
  // ... render JSX only
}
```

-----

## 7. Axios with Interceptor

```js
// services/api.js — create once, use everywhere
import axios from "axios"
import useAuthStore from "../store/useAuthStore"

const api = axios.create({
  baseURL: "https://api.example.com",
  timeout: 10000,
})

// REQUEST → auto-add token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// RESPONSE → handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = "/login"
    }
    return Promise.reject(error)
  }
)

export default api
```

**Key trick:** `useAuthStore.getState()` lets you access Zustand **outside** React components — perfect for interceptors.

-----

## 8. OAuth 2.0 Flow

```
User clicks "Login with Google"
        ↓
Redirect to Google consent screen
        ↓
Google redirects → /auth/callback?code=ABC123
        ↓
React catches the code (AuthCallbackPage)
        ↓
Send code to YOUR backend (never to Google directly from frontend)
        ↓
Backend returns { user, token, refreshToken }
        ↓
Store in Zustand (persist) → axios interceptor auto-attaches token
        ↓
Navigate to /dashboard
```

**Files needed:**

- `authService.js` — `loginWithGoogle()`, `exchangeCode()`
- `AuthCallbackPage.jsx` — catches `?code=` from URL
- `ProtectedRoute.jsx` — guards private pages
- `App.jsx` — route setup

-----

## 9. Dashboard + Forms with Tailwind

**Tailwind alone is fine for:**

- Layout, spacing, colors, typography
- Simple inputs and buttons
- Stat cards, sidebars, navbars

**Add these libraries for complex needs:**

|Component                    |Library                  |
|-----------------------------|-------------------------|
|Form state + validation      |`react-hook-form` + `zod`|
|Complex data tables          |`TanStack Table`         |
|Charts                       |`Recharts`               |
|Dropdowns                    |`react-select`           |
|Date picker                  |`react-datepicker`       |
|Notifications                |`react-hot-toast`        |
|Pre-built Tailwind components|`shadcn/ui` ⭐            |

-----

## Full Architecture

```
Page Component (View)
    ↓ uses
Custom Hook (Presenter)
    ↓ calls
Service file (Model)
    ↓ calls
api.js (Axios instance)
    ↓ interceptor adds token from Zustand automatically
Backend API
    ↓ 401 expired?
Interceptor → refresh token or logout + redirect
```

-----

## Folder Structure

```
src/
├── services/
│   ├── api.js                ← axios instance + interceptors
│   ├── authService.js        ← OAuth, login, logout, refresh
│   └── productService.js     ← feature-specific services
├── store/
│   └── useAuthStore.js       ← Zustand + persist
├── hooks/
│   ├── useLoginPresenter.js  ← login logic
│   └── useProducts.js        ← products logic
├── components/
│   ├── ProtectedRoute.jsx    ← route guard
│   └── Button.tsx            ← reusable component
├── stories/
│   └── Button.stories.tsx    ← Storybook stories
├── pages/
│   ├── LoginPage.jsx
│   ├── AuthCallbackPage.jsx
│   └── DashboardPage.jsx
└── App.jsx                   ← all routes
```

### Storybook Convention

Stories live in a **dedicated `src/stories/` folder**, separate from components.

```
src/
├── components/
│   ├── Button.tsx        ← component
│   └── Card.tsx
└── stories/
    ├── Button.stories.tsx  ← imports from ../components/Button
    └── Card.stories.tsx    ← imports from ../components/Card
```

**Rules:**
- ✅ All stories go in `src/stories/`
- ✅ Import components with relative path `../components/ComponentName`
- ❌ Never put stories inside `src/components/`
- ❌ Never put stories in `src/` root

-----

## Decision Cheatsheet

|Problem                        |Solution                      |
|-------------------------------|------------------------------|
|Local UI state                 |`useState`                    |
|Shared state 1–2 levels        |props                         |
|Shared state 3+ levels         |Zustand                       |
|Survive page refresh           |Zustand + `persist`           |
|API call on page load          |`useEffect` with `[]`         |
|API call on user action        |event handler                 |
|Token on every request         |Axios request interceptor     |
|401 / token expired            |Axios response interceptor    |
|Guard private pages            |`ProtectedRoute` component    |
|OAuth 2.0                      |React Router + Axios + Zustand|
|Separate logic from UI         |Custom hooks as Presenters    |
|Complex forms                  |`react-hook-form` + `zod`     |
|Tailwind + pre-built components|`shadcn/ui`                   |