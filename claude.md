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

## 10. File Upload Pattern

Same MVP pattern applies — hook handles all logic, component is pure UI.

```
services/uploadService.ts     → Model  (multipart API call + progress)
hooks/useUploadPresenter.ts   → Presenter (loading, progress, error, success)
pages/UploadPage.tsx          → View   (pure UI)
```

```ts
// services/uploadService.ts
const uploadService = {
  async uploadFile(file: File, onProgress?: (percent: number) => void) {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (e) => {
        if (e.total) onProgress?.(Math.round((e.loaded * 100) / e.total))
      },
    })
    return data
  },
}
```

```ts
// hooks/useUploadPresenter.ts — logic only
export function useUploadPresenter() {
  const [progress, setProgress] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const onFileSubmit = async (file: File) => {
    try {
      setLoading(true)
      setError(null)
      setSuccess(false)
      await uploadService.uploadFile(file, setProgress)
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setLoading(false)
      setProgress(0)
    }
  }

  return { progress, loading, error, success, onFileSubmit }
}
```

```tsx
// pages/UploadPage.tsx — UI only, zero logic
export default function UploadPage() {
  const { progress, loading, error, success, onFileSubmit } = useUploadPresenter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onFileSubmit(file)
  }

  return (
    <div>
      <input type="file" onChange={handleChange} disabled={loading} />
      {loading && <p>Uploading... {progress}%</p>}
      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-500">Upload complete!</p>}
    </div>
  )
}
```

**Upload state lives in the hook:**

|State     |Type   |Purpose                     |
|----------|-------|----------------------------|
|`loading` |boolean|Disable button during upload|
|`progress`|number |0–100% for progress bar     |
|`error`   |string |Show error message          |
|`success` |boolean|Show success feedback       |

**Key trick:** Axios `onUploadProgress` callback is passed from hook → service, keeping the service reusable and the hook in control of state.

-----

## 11. Data Fetching — Where Logic Lives

|Scenario                       |Pattern                                             |
|-------------------------------|----------------------------------------------------|
|Simple page with 1 list        |Fetch in page hook → pass props down                |
|Complex page with many sections|Each section has its own hook                       |
|Upload / mutation              |`useXxxPresenter` hook with loading, progress, error|
|Large apps                     |`React Query` / `SWR` replaces `useEffect` fetching |

**Rule:** One hook per feature. Page is always pure UI.

```
hooks/useLoginPresenter.ts     ← login logic
hooks/useDashboardPresenter.ts ← dashboard data
hooks/useUploadPresenter.ts    ← upload logic
```

-----

## 12. Pattern 3 — Custom Hook per Feature (Most Popular in 2024–2026)

This is the **industry standard** approach for modern React.

### The Pattern

```tsx
// services/productService.ts — API calls (Model)
const productService = {
  async getAll() {
    const { data } = await api.get('/products')
    return data
  },
}

// hooks/useProductsPresenter.ts — all logic (Presenter)
export function useProductsPresenter() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const data = await productService.getAll()
        setProducts(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return { products, loading, error }
}

// pages/ProductsPage.tsx — pure UI (View)
export default function ProductsPage() {
  const { products, loading, error } = useProductsPresenter()

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>
  
  return (
    <div>
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
```

### Why Pattern 3 Wins

|Aspect|Pattern 1 (Logic in Component)|Pattern 2 (Props Down)|**Pattern 3 (Hook)**|
|---|---|---|---|
|Reusability|❌ Locked|✅ Via props|✅✅ Anywhere|
|Testability|❌ Hard|✅ Medium|✅✅ Easy|
|Component Size|❌ Bloated|✅ Small|✅✅ Minimal|
|Data Sharing|❌ Prop drilling|❌ Prop drilling|✅✅ Just call hook|
|Self-contained|✅ Yes|❌ No|✅✅ Yes|
|Maintainability|❌ Mixed concerns|✅ OK|✅✅ Clear separation|

### Pattern 3 vs React Query

**Pattern 3 (with `useEffect`):**
- ✅ Simple, no dependencies
- ✅ Full control over caching/retry
- ❌ Manual loading/error states
- ❌ Manual cleanup

**React Query (production large apps):**
- ✅ Auto-caching, auto-retry
- ✅ Background refetch
- ❌ Extra dependency
- ❌ Learning curve

**Rule:** Start with Pattern 3. Switch to React Query when you need advanced caching.

### Examples from Your Project

```tsx
// ✅ useLoginPresenter.ts — already using Pattern 3
export function useLoginPresenter() {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const setAuth = useAuthStore(s => s.setAuth)

  const onLoginSubmit = async (values: LoginFormValues) => {
    try {
      setLoading(true)
      const { user, token, refreshToken } = await authService.login(
        values.email,
        values.password
      )
      setAuth(user, token, refreshToken)
      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return { error, loading, onLoginSubmit, onLoginWithGoogle }
}

// ✅ LoginPage.tsx — pure UI
export default function LoginPage() {
  const { error, loading, onLoginSubmit } = useLoginPresenter()
  const { register, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  return (
    <form onSubmit={handleSubmit(onLoginSubmit)}>
      {/* JSX only, zero logic */}
    </form>
  )
}
```

### Best Practices

✅ **Do:**
- One hook per feature/page
- Keep hooks focused and single-responsibility
- Export hook return value as a named type
- Use Zustand for global state (auth, user, cart)
- Use custom hooks for local feature logic

❌ **Don't:**
- Put logic inside components
- Fetch in multiple places
- Use multiple hooks for one feature
- Mix API calls with UI logic

### When NOT to Use Pattern 3

❌ Simple local state:
```tsx
const [isOpen, setIsOpen] = useState(false) // Just use useState
```

❌ Tiny components:
```tsx
function Button({ onClick, label }) {
  return <button onClick={onClick}>{label}</button> // No hook needed
}
```

### Industry Standard

- **React Query / SWR** = Pattern 3 + auto-caching (enterprise)
- **Next.js** = Pattern 3 in Server Components
- **Vue 3** = Composables (same concept)
- **Svelte** = Stores (same idea)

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
|File upload                    |`useUploadPresenter` hook     |
|Upload progress                |Axios `onUploadProgress` → hook state|

