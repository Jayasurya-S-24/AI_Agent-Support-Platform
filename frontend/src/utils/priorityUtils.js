export const PRIORITIES = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL',
};

export const PRIORITY_LABELS = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  CRITICAL: 'Critical',
};

export const PRIORITY_COLORS = {
  LOW: 'bg-green-500',
  MEDIUM: 'bg-yellow-500',
  HIGH: 'bg-orange-500',
  CRITICAL: 'bg-red-500',
};

export const getPriorityLabel = (priority) => {
  return PRIORITY_LABELS[priority] || priority;
};

export const getPriorityColor = (priority) => {
  return PRIORITY_COLORS[priority] || 'bg-gray-500';
};

export const getPriorityOrder = (priority) => {
  const order = {
    [PRIORITIES.CRITICAL]: 1,
    [PRIORITIES.HIGH]: 2,
    [PRIORITIES.MEDIUM]: 3,
    [PRIORITIES.LOW]: 4,
  };
  return order[priority] || 5;
};

export const sortTicketsByPriority = (tickets) => {
  return [...tickets].sort((a, b) => {
    return getPriorityOrder(a.priority) - getPriorityOrder(b.priority);
  });
};