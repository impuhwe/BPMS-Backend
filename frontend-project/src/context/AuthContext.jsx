import { createContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('bpmsAuth')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setUser(parsed.user)
      } catch (error) {
        localStorage.removeItem('bpmsAuth')
        localStorage.removeItem('bpmsToken')
      }
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    const data = await api.login(username, password)
    localStorage.setItem('bpmsAuth', JSON.stringify({ token: data.token, user: data.user }))
    localStorage.setItem('bpmsToken', data.token)
    setUser(data.user)
    return data
  }

  const logout = () => {
    localStorage.removeItem('bpmsAuth')
    localStorage.removeItem('bpmsToken')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
