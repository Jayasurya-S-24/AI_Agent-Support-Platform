import api from './api'

export const authService = {
  login: async (email, password) => {
    const res = await api.post('/auth/login', { email, password })
    if (res.data.token) {
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('role', res.data.role)
      localStorage.setItem('user', JSON.stringify(res.data.user))
    }
    return res.data
  },

  signup: async (name, email, password, role) => {
    const res = await api.post('/auth/signup', { name, email, password, role })
    return res.data
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('user')
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user')
    return user ? JSON.parse(user) : null
  },

  getToken: () => localStorage.getItem('token'),
  getRole: () => localStorage.getItem('role'),
}