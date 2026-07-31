export const dummyUsers = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'ADMIN',
  },
  {
    id: 2,
    name: 'Call Agent 1',
    email: 'call1@example.com',
    role: 'CALL_TEAM',
  },
  {
    id: 3,
    name: 'Email Agent 1',
    email: 'email1@example.com',
    role: 'EMAIL_TEAM',
  },
  {
    id: 4,
    name: 'Customer 1',
    email: 'customer1@example.com',
    role: 'CUSTOMER',
  },
];

export const dummyTickets = [
  {
    ticket_id: 1,
    customer_email: 'customer1@example.com',
    subject: 'Refund not received',
    description: 'I returned the item but refund is not credited yet.',
    priority: 'MEDIUM',
    status: 'OPEN',
    assigned_team: 'EMAIL_TEAM',
    category: 'REFUND',
    created_at: '2026-07-01T10:30:00Z',
  },
  {
    ticket_id: 2,
    customer_email: 'customer2@example.com',
    subject: 'Wrong item delivered',
    description: 'Received wrong product in my order.',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    assigned_team: 'CALL_TEAM',
    category: 'DELIVERY',
    created_at: '2026-07-02T14:15:00Z',
  },
  {
    ticket_id: 3,
    customer_email: 'customer3@example.com',
    subject: 'Payment failed but amount deducted',
    description: 'Payment showed failed but amount was deducted from account.',
    priority: 'CRITICAL',
    status: 'OPEN',
    assigned_team: 'CALL_TEAM',
    category: 'PAYMENT',
    created_at: '2026-07-03T09:00:00Z',
  },
  {
    ticket_id: 4,
    customer_email: 'customer4@example.com',
    subject: 'Product damaged during delivery',
    description: 'Product received in damaged condition.',
    priority: 'MEDIUM',
    status: 'RESOLVED',
    assigned_team: 'EMAIL_TEAM',
    category: 'DAMAGED',
    created_at: '2026-07-04T11:45:00Z',
  },
  {
    ticket_id: 5,
    customer_email: 'customer5@example.com',
    subject: 'Order tracking not updating',
    description: 'Order status is not updating for last 3 days.',
    priority: 'LOW',
    status: 'OPEN',
    assigned_team: 'EMAIL_TEAM',
    category: 'TRACKING',
    created_at: '2026-07-05T16:20:00Z',
  },
];

export const dummyAnalytics = {
  total_tickets: 120,
  open_tickets: 45,
  resolved_tickets: 75,
  tickets_by_priority: {
    LOW: 10,
    MEDIUM: 22,
    HIGH: 15,
    CRITICAL: 8,
  },
  tickets_by_status: {
    OPEN: 45,
    IN_PROGRESS: 20,
    RESOLVED: 75,
  },
  team_performance: {
    CALL_TEAM: { resolved: 30, avg_time_hours: 4 },
    EMAIL_TEAM: { resolved: 45, avg_time_hours: 12 },
  },
};

export const dummyAIResults = [
  {
    ticket_id: 1,
    predicted_category: 'REFUND',
    predicted_priority: 'MEDIUM',
    confidence_score: 0.91,
    summary: 'Refund issue with moderate urgency.',
    suggested_reply:
      'We apologize for the delay. Your refund is being processed and will be credited within 5-7 business days.',
  },
  {
    ticket_id: 2,
    predicted_category: 'DELIVERY',
    predicted_priority: 'HIGH',
    confidence_score: 0.87,
    summary: 'Wrong item delivered, high priority.',
    suggested_reply:
      'We are sorry for the mistake. We will arrange the correct item delivery and pickup for the wrong one.',
  },
];

export const dummyChatMessages = [
  {
    id: 1,
    sender: 'customer',
    message: 'Where is my refund?',
    timestamp: '2026-07-05T10:00:00Z',
  },
  {
    id: 2,
    sender: 'bot',
    message:
      'Your refund complaint is being reviewed. Please share your order ID for faster help.',
    timestamp: '2026-07-05T10:00:05Z',
  },
  {
    id: 3,
    sender: 'customer',
    message: 'Order ID is ORD12345',
    timestamp: '2026-07-05T10:01:00Z',
  },
  {
    id: 4,
    sender: 'bot',
    message:
      'Thank you. Your refund for order ORD12345 is under process and will be completed soon.',
    timestamp: '2026-07-05T10:01:10Z',
  },
];