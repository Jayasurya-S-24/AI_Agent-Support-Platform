import api from './api'

export const chatbotService = {
  sendMessage: async (message, sessionId = null) => {
    const response = await api.post('/chatbot/message', {
      message,
      session_id: sessionId,
    })
    return response.data
  },

  getChatHistory: async (sessionId) => {
    const response = await api.get(`/chatbot/history/${sessionId}`)
    return response.data
  },

  createSession: async (customerId) => {
    const response = await api.post('/chatbot/session', {
      customer_id: customerId,
    })
    return response.data
  },
}