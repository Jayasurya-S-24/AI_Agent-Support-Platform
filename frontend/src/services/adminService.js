import api from './api'

export const adminService = {
  getDashboardSummary: async () => {
    const response = await api.get('/admin/dashboard')
    return response.data
  },

  getAllUsers: async () => {
    const response = await api.get('/admin/users')
    return response.data
  },

  createUser: async (userData) => {
    const response = await api.post('/admin/users', userData)
    return response.data
  },

  updateUser: async (userId, userData) => {
    const response = await api.put(`/admin/users/${userId}`, userData)
    return response.data
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`/admin/users/${userId}`)
    return response.data
  },

  getJiraLogs: async () => {
    const response = await api.get('/admin/jira-logs')
    return response.data
  },

  submitAIFeedback: async (
    ticketId,
    isCorrect,
    actualCategory,
    actualPriority
  ) => {
    const response = await api.post('/admin/ai-feedback', {
      ticket_id: ticketId,
      is_correct: isCorrect,
      actual_category: actualCategory,
      actual_priority: actualPriority,
    })
    return response.data
  },
}