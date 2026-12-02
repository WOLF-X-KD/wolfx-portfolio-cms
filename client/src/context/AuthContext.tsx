import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { registerAuthFailureHandler, setAccessToken } from '../services/apiClient'
import { portfolioApi } from '../services/portfolioApi'
import type { AdminUser } from '../types/portfolio'
import { AuthContext } from './authContextDef'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [isInitializing, setIsInitializing] = useState(() =>
    typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')
  )

  useEffect(() => {
    registerAuthFailureHandler(() => {
      setAccessToken(null)
      setUser(null)
    })

    if (!window.location.pathname.startsWith('/admin')) {
      return
    }

    let active = true
    portfolioApi
      .refresh()
      .then((res) => {
        if (!active) return
        setAccessToken(res.accessToken)
        setUser(res.user)
      })
      .catch(() => {
        if (!active) return
        setAccessToken(null)
        setUser(null)
      })
      .finally(() => {
        if (active) setIsInitializing(false)
      })

    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const res = await portfolioApi.login(email, password)
    setAccessToken(res.accessToken)
    setUser(res.user)
  }, [])

  const logout = useCallback(async () => {
    try {
      await portfolioApi.logout()
    } finally {
      setAccessToken(null)
      setUser(null)
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isInitializing,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
