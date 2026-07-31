import api from './api'

export const ticketService = {
  createTicket: async (data) => {
    const res = await api.post('/tickets/', data)
    return res.data
  },

  getMyTickets: async () => {
    const res = await api.get('/tickets/my')
    return res.data
  },

  getAllTickets: async () => {
    const res = await api.get('/tickets/')
    return res.data
  },

  getTicketById: async (id) => {
    const res = await api.get(`/tickets/${id}`)
    return res.data
  },

  updateTicketStatus: async (id, status) => {
    const res = await api.put(`/tickets/${id}/status`, { status })
    return res.data
  },
}