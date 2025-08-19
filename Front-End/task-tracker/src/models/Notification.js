import { NOTIFICATION_TYPE, NOTIFICATION_STATUS } from '../types/index.js';

export class Notification {
  constructor(data = {}) {
    this.id = data.id || null;
    this.title = data.title || '';
    this.description = data.description || '';
    this.type = data.type || NOTIFICATION_TYPE.SYSTEM_UPDATE;
    this.status = data.status || NOTIFICATION_STATUS.UNREAD;
    this.date = data.date || new Date().toISOString();
    this.duration = data.duration || '';
    this.read = data.read || false;
    this.userId = data.userId || null;
    this.relatedId = data.relatedId || null; // ID of related task, user, etc.
    this.createdAt = data.createdAt || new Date().toISOString();
    this.readAt = data.readAt || null;
  }

  // Static method to create a mock notification for development
  static createMockNotification() {
    return new Notification({
      id: 1,
      title: "Task Assigned",
      description: "You have been assigned to a new task",
      type: NOTIFICATION_TYPE.TASK_ASSIGNED,
      date: "2024-01-01",
      duration: "1 Year",
      read: false
    });
  }

  // Method to mark notification as read
  markAsRead() {
    this.read = true;
    this.status = NOTIFICATION_STATUS.READ;
    this.readAt = new Date().toISOString();
  }

  // Method to mark notification as unread
  markAsUnread() {
    this.read = false;
    this.status = NOTIFICATION_STATUS.UNREAD;
    this.readAt = null;
  }

  // Method to check if notification is recent (within 24 hours)
  isRecent() {
    const now = new Date();
    const notificationDate = new Date(this.date);
    const diffTime = now - notificationDate;
    const diffHours = diffTime / (1000 * 60 * 60);
    return diffHours <= 24;
  }

  // Method to get notification age in human readable format
  getAge() {
    const now = new Date();
    const notificationDate = new Date(this.date);
    const diffTime = now - notificationDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));

    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    } else if (diffHours > 0) {
      return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    } else if (diffMinutes > 0) {
      return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
    } else {
      return 'Just now';
    }
  }

  // Method to check if notification is actionable
  isActionable() {
    return this.type === NOTIFICATION_TYPE.TASK_ASSIGNED || 
           this.type === NOTIFICATION_TYPE.TASK_OVERDUE;
  }
}

// Export a default instance for backward compatibility
export const defaultNotification = Notification.createMockNotification();