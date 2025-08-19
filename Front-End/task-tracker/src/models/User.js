import { USER_ROLES, USER_STATUS } from '../types/index.js';

export class User {
  constructor(data = {}) {
    this.id = data.id || null;
    this.name = data.name || '';
    this.email = data.email || '';
    this.phoneNumber = data.phoneNumber || '';
    this.department = data.department || '';
    this.profilePicture = data.profilePicture || '';
    this.specialization = data.specialization || '';
    this.joinedDate = data.joinedDate || new Date().toISOString();
    this.status = data.status || USER_STATUS.ACTIVE;
    this.role = data.role || USER_ROLES.STUDENT;
    this.isAuthenticated = data.isAuthenticated || false;
    this.assignedTasks = data.assignedTasks || [];
    this.notifications = data.notifications || [];
  }

  // Static method to create a mock user for development
  static createMockUser() {
    return new User({
      id: 1,
      name: "Islam",
      email: "islam@gmail.com",
      phoneNumber: "01503157915",
      department: "Software",
      profilePicture: "../assets/wael.jpeg",
      specialization: "Engineer",
      joinedDate: "2025-01-01",
      status: USER_STATUS.ACTIVE,
      role: USER_ROLES.TEACHER,
      isAuthenticated: true
    });
  }

  // Method to check if user has permission
  hasPermission(requiredRole) {
    return this.role >= requiredRole;
  }

  // Method to get user's full name
  getFullName() {
    return this.name;
  }

  // Method to check if user is admin
  isAdmin() {
    return this.role === USER_ROLES.ADMIN;
  }

  // Method to check if user is teacher
  isTeacher() {
    return this.role >= USER_ROLES.TEACHER;
  }
}

// Export a default instance for backward compatibility
export const defaultUser = User.createMockUser();
