export const ROLES = {
  ADMIN: 'ADMIN',
  CALL_TEAM: 'CALL_TEAM',
  EMAIL_TEAM: 'EMAIL_TEAM',
  CUSTOMER: 'CUSTOMER',
};

export const ROLE_LABELS = {
  ADMIN: 'Admin',
  CALL_TEAM: 'Call Centre Team',
  EMAIL_TEAM: 'Email Team',
  CUSTOMER: 'Customer',
};

export const canAccessRoute = (userRole, requiredRole) => {
  if (!userRole) return false;
  return userRole === requiredRole;
};

export const getRoleDisplayName = (role) => {
  return ROLE_LABELS[role] || role;
};

export const isInternalUser = (role) => {
  return [ROLES.ADMIN, ROLES.CALL_TEAM, ROLES.EMAIL_TEAM].includes(role);
};