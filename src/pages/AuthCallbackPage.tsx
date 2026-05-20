import { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import authService from '../services/authService'
import useAuthStore from '../store/useAuthStore'

export default function AuthCallbackPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)
  const called = useRef(false)

  useEffect(() => {
    const code = searchParams.get('code')
    if (!code || called.current) return
    called.current = true

    authService
      .exchangeCode(code)
      .then(({ user, token, refreshToken }) => {
        setAuth(user, token, refreshToken)
        navigate('/dashboard', { replace: true })
      })
      .catch((err: unknown) => {
        console.error('Keycloak callback error:', err)
        navigate('/login', { replace: true })
      })
  }, [searchParams, navigate, setAuth])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-500 text-sm">Completing sign-in…</p>
    </div>
  )
}

