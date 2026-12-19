import { createContext, useContext, useEffect, useState } from 'react'
import { api, getToken, setToken, removeToken } from '../utils/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    if (!getToken()) {
      setLoading(false)
      return () => {}
    }
    api('/auth/me')
      .then((u) => alive && setUser(u))
      .catch(() => removeToken()) // expired/invalid token → stay logged out
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [])

  async function register({ name, email, password, phone }) {
    const data = await api('/auth/register', {
      method: 'POST',
      body: { name, email, password, phone },
    })
    setToken(data.token) // session starts immediately
    setUser(data.user)
    return data.user
  }

  async function login(email, password) {
    const data = await api('/auth/login', {
      method: 'POST',
      body: { email, password },
    })
    setToken(data.token)
    setUser(data.user)
    return data.user
  }

  function logout() {
    removeToken() // forget the JWT → next request has no identity
    setUser(null)
  }

  async function updateProfile(patch) {
    const updated = await api('/auth/profile', { method: 'PUT', body: patch })
    setUser(updated)
    return updated
  }

  const value = { user, loading, isLoggedIn: !!user, register, login, logout, updateProfile }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
