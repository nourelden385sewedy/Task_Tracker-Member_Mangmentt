import { User } from '../models/User.js';
import { Task } from '../models/Task.js';
import { Notification } from '../models/Notification.js';
import { TASK_STATUS, TASK_PRIORITY, TASK_EFFORT_LEVEL, NOTIFICATION_TYPE } from '../types/index.js';

// Mock data for development
export const mockUsers = [
  new User({
    id: 1,
    name: "Islam",
    email: "islam@gmail.com",
    phoneNumber: "01503157915",
    department: "Software",
    profilePicture: "../assets/wael.jpeg",
    specialization: "Engineer",
    joinedDate: "2025-01-01",
    role: 1, // Admin
    isAuthenticated: true
  }),
  new User({
    id: 2,
    name: "Ahmed",
    email: "ahmed@gmail.com",
    phoneNumber: "01234567890",
    department: "Software",
    profilePicture: "../assets/user.png",
    specialization: "Student",
    joinedDate: "2024-09-01",
    role: 1, // Stud  ent
    isAuthenticated: true
  }),
  new User({
    id: 3,
    name: "Eng. Rwan",
    email: "rwan@gmail.com",
    phoneNumber: "09876543210",
    department: "Software",
    profilePicture: "../assets/user.png",
    specialization: "Professor",
    joinedDate: "2020-01-01",
    role: 3, // Admin
    isAuthenticated: true
  })
];

export const mockTasks = [
  new Task({
    id: 1,
    title: "Finish The Front End",
    description: "Complete the frontend development for the task tracker application",
    status: TASK_STATUS.IN_PROGRESS,
    priority: TASK_PRIORITY.HIGH,
    effortLevel: TASK_EFFORT_LEVEL.HIGH,
    dueDate: "2025-01-01",
    beginDate: "2024-01-01",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  }),
  new Task({
    id: 2,
    title: "Database Design",
    description: "Design and implement the database schema for the task tracker",
    status: TASK_STATUS.COMPLETED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2024-12-01",
    beginDate: "2024-11-01",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  }),
  new Task({
    id: 3,
    title: "API Development",
    description: "Develop RESTful APIs for the backend system",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.HIGH,
    effortLevel: TASK_EFFORT_LEVEL.HIGH,
    dueDate: "2025-02-01",
    beginDate: "2025-01-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 2
  }),
  new Task({
    id: 5,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 6,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 7,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 8,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 4,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 9,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 10,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 11,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
  ,
  new Task({
    id: 12,
    title: "Testing & Documentation",
    description: "Write comprehensive tests and documentation",
    status: TASK_STATUS.NOT_STARTED,
    priority: TASK_PRIORITY.MEDIUM,
    effortLevel: TASK_EFFORT_LEVEL.MEDIUM,
    dueDate: "2025-03-01",
    beginDate: "2025-02-15",
    assignedBy: "Eng. Rwan",
    assignedTo: 1
  })
];

export const mockNotifications = [
  new Notification({
    id: 1,
    title: "Task Assigned",
    description: "You have been assigned to a new task: API Development",
    type: NOTIFICATION_TYPE.TASK_ASSIGNED,
    date: "2024-12-15",
    relatedId: 3,
    userId: 2
  }),
  new Notification({
    id: 2,
    title: "Task Completed",
    description: "Database Design task has been completed",
    type: NOTIFICATION_TYPE.TASK_COMPLETED,
    date: "2024-12-01",
    relatedId: 2,
    userId: 1
  }),
  new Notification({
    id: 3,
    title: "System Update",
    description: "New features have been added to the task tracker",
    type: NOTIFICATION_TYPE.SYSTEM_UPDATE,
    date: "2024-11-30",
    userId: 1
  })
];

// Service methods
export const mockDataService = {
  // User methods
  getUsers: () => Promise.resolve(mockUsers),
  getUserById: (id) => Promise.resolve(mockUsers.find(user => user.id === id)),
  getCurrentUser: () => Promise.resolve(mockUsers[0]), // Default to first user

  // Task methods
  getTasks: () => Promise.resolve(mockTasks),
  getTaskById: (id) => Promise.resolve(mockTasks.find(task => task.id === id)),
  getTasksByUser: (userId) => Promise.resolve(mockTasks.filter(task => task.assignedTo === userId)),
  createTask: (taskData) => {
    const newTask = new Task({
      ...taskData,
      id: mockTasks.length + 1,
      createdAt: new Date().toISOString()
    });
    mockTasks.push(newTask);
    return Promise.resolve(newTask);
  },
  updateTask: (id, updates) => {
    const taskIndex = mockTasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
      mockTasks[taskIndex] = { ...mockTasks[taskIndex], ...updates, updatedAt: new Date().toISOString() };
      return Promise.resolve(mockTasks[taskIndex]);
    }
    return Promise.reject(new Error('Task not found'));
  },
  deleteTask: (id) => {
    const taskIndex = mockTasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
      const deletedTask = mockTasks.splice(taskIndex, 1)[0];
      return Promise.resolve(deletedTask);
    }
    return Promise.reject(new Error('Task not found'));
  },

  // Notification methods
  getNotifications: () => Promise.resolve(mockNotifications),
  getNotificationsByUser: (userId) => Promise.resolve(mockNotifications.filter(notif => notif.userId === userId)),
  markNotificationAsRead: (id) => {
    const notification = mockNotifications.find(notif => notif.id === id);
    if (notification) {
      notification.markAsRead();
      return Promise.resolve(notification);
    }
    return Promise.reject(new Error('Notification not found'));
  }
};
