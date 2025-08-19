import { TASK_STATUS, TASK_PRIORITY, TASK_EFFORT_LEVEL } from '../types/index.js';

export class Task {
  constructor(data = {}) {
    this.id = data.id || null;
    this.title = data.title || '';
    this.description = data.description || '';
    this.status = data.status || TASK_STATUS.NOT_STARTED;
    this.priority = data.priority || TASK_PRIORITY.MEDIUM;
    this.effortLevel = data.effortLevel || TASK_EFFORT_LEVEL.MEDIUM;
    this.dueDate = data.dueDate || null;
    this.beginDate = data.beginDate || new Date().toISOString();
    this.assignedBy = data.assignedBy || '';
    this.assignedTo = data.assignedTo || null;
    this.duration = data.duration || '';
    this.comments = data.comments || [];
    this.attachments = data.attachments || [];
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
  }

  // Static method to create a mock task for development
  static createMockTask() {
    return new Task({
      id: 1,
      title: "Finish The Front End",
      description: "Complete the frontend development for the task tracker application",
      status: TASK_STATUS.IN_PROGRESS,
      priority: TASK_PRIORITY.HIGH,
      effortLevel: TASK_EFFORT_LEVEL.HIGH,
      dueDate: "2025-01-01",
      beginDate: "2024-01-01",
      assignedBy: "Eng. Rwan",
      duration: "1 Year"
    });
  }

  // Method to check if task is overdue
  isOverdue() {
    if (!this.dueDate) return false;
    return new Date(this.dueDate) < new Date();
  }

  // Method to get task progress percentage
  getProgressPercentage() {
    const statusProgress = {
      [TASK_STATUS.NOT_STARTED]: 0,
      [TASK_STATUS.IN_PROGRESS]: 50,
      [TASK_STATUS.COMPLETED]: 100,
      [TASK_STATUS.ON_HOLD]: 25,
      [TASK_STATUS.CANCELLED]: 0
    };
    return statusProgress[this.status] || 0;
  }

  // Method to check if task can be edited
  canEdit() {
    return this.status !== TASK_STATUS.COMPLETED && this.status !== TASK_STATUS.CANCELLED;
  }

  // Method to update task status
  updateStatus(newStatus) {
    if (Object.values(TASK_STATUS).includes(newStatus)) {
      this.status = newStatus;
      this.updatedAt = new Date().toISOString();
      return true;
    }
    return false;
  }

  // Method to get days until due
  getDaysUntilDue() {
    if (!this.dueDate) return null;
    const due = new Date(this.dueDate);
    const now = new Date();
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }
}

// Export a default instance for backward compatibility
export const defaultTask = Task.createMockTask();