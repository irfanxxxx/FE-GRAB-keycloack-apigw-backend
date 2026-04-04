import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import authService from '../services/authService'
import useAuthStore from '../store/useAuthStore'

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export function useLoginPresenter() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)

  const onLoginSubmit = async (values: LoginFormValues) => {
    try {
      setLoading(true)
      setError(null)
      const { user, token, refreshToken } = await authService.login(values.email, values.password)
      setAuth(user, token, refreshToken)
      navigate('/dashboard')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const onLoginWithGoogle = () => {
    authService.loginWithGoogle()
  }

  return { error, loading, onLoginSubmit, onLoginWithGoogle }
}

