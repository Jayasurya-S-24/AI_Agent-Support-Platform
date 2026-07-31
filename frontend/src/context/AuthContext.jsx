import { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(authService.getCurrentUser())
  const [role, setRole] = useState(authService.getRole())
  const [token, setToken] = useState(authService.getToken())

  useEffect(() => {
    const storedUser = authService.getCurrentUser()
    const storedRole = authService.getRole()
    const storedToken = authService.getToken()
    setUser(storedUser)
    setRole(storedRole)
    setToken(storedToken)
  }, [])

  const login = async (email, password) => {
    const data = await authService.login(email, password)
    setUser(data.user)
    setRole(data.role)
    setToken(data.token)
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    setRole(null)
    setToken(null)
  }

  const value = { user, role, token, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}