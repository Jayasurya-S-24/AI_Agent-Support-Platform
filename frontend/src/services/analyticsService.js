import api from './api'

export const analyticsService = {
  getOverview: async () => {
    const response = await api.get('/analytics/overview')
    return response.data
  },

  getTicketsByPriority: async () => {
    const response = await api.get('/analytics/priority')
    return response.data
  },

  getTicketsByStatus: async () => {
    const response = await api.get('/analytics/status')
    return response.data
  },

  getTeamPerformance: async () => {
    const response = await api.get('/analytics/team-performance')
    return response.data
  },

  getAIAccuracy: async () => {
    const response = await api.get('/analytics/ai-accuracy')
    return response.data
  },
}