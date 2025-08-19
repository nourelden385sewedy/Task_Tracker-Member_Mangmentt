// User Types
export const USER_ROLES = {
  STUDENT: 1,
  TEACHER: 2,
  ADMIN: 3
};

export const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  SUSPENDED: 'suspended'
};

// Task Types
export const TASK_STATUS = {
  NOT_STARTED: 'Not Started',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  ON_HOLD: 'On Hold',
  CANCELLED: 'Cancelled'
};

export const TASK_PRIORITY = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent'
};

export const TASK_EFFORT_LEVEL = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High'
};

// Notification Types
export const NOTIFICATION_TYPE = {
  TASK_ASSIGNED: 'task_assigned',
  TASK_COMPLETED: 'task_completed',
  TASK_OVERDUE: 'task_overdue',
  SYSTEM_UPDATE: 'system_update'
};

export const NOTIFICATION_STATUS = {
  READ: 'read',
  UNREAD: 'unread'
};
