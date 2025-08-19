import { useState, useEffect, useCallback } from 'react';
import { mockDataService } from '../services/mockDataService.js';

export const useTasks = (userId = null) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    assignedTo: 'all',
    dueDate: 'all',
    search: ''
  });

  // Load tasks
  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      let tasksData;
      if (userId) {
        tasksData = await mockDataService.getTasksByUser(userId);
      } else {
        tasksData = await mockDataService.getTasks();
      }
      
      setTasks(tasksData);
    } catch (err) {
      setError(err.message);
      console.error('Error loading tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Create task
  const createTask = useCallback(async (taskData) => {
    try {
      setError(null);
      const newTask = await mockDataService.createTask({
        ...taskData,
        assignedTo: userId || taskData.assignedTo
      });
      
      setTasks(prevTasks => [...prevTasks, newTask]);
      return newTask;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [userId]);

  // Update task
  const updateTask = useCallback(async (id, updates) => {
    try {
      setError(null);
      const updatedTask = await mockDataService.updateTask(id, updates);
      
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === id ? updatedTask : task
        )
      );
      
      return updatedTask;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Delete task
  const deleteTask = useCallback(async (id) => {
    try {
      setError(null);
      await mockDataService.deleteTask(id);
      
      setTasks(prevTasks => 
        prevTasks.filter(task => task.id !== id)
      );
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  // Filter tasks
  const filteredTasks = useCallback(() => {
    return tasks.filter(task => {
      // Status filter
      if (filters.status !== 'all' && task.status !== filters.status) {
        return false;
      }
      
      // Priority filter
      if (filters.priority !== 'all' && task.priority !== filters.priority) {
        return false;
      }

      // Assigned To filter
      if (filters.assignedTo !== 'all' && 
          (task.assignedTo || task.assignedby) !== filters.assignedTo) {
        return false;
      }

      // Due Date filter
      if (filters.dueDate !== 'all') {
        const today = new Date();
        const dueDate = new Date(task.dueDate);
        
        switch (filters.dueDate) {
          case 'overdue':
            if (!(dueDate < today && task.status !== 'Completed')) {
              return false;
            }
            break;
          case 'today':
            if (dueDate.toDateString() !== today.toDateString()) {
              return false;
            }
            break;
          case 'this-week':
            const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
            if (!(dueDate <= weekFromNow && dueDate >= today)) {
              return false;
            }
            break;
          case 'this-month':
            const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
            if (!(dueDate <= monthFromNow && dueDate >= today)) {
              return false;
            }
            break;
          case 'no-due-date':
            if (task.dueDate) {
              return false;
            }
            break;
        }
      }
      
      // Search filter
      if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase()) &&
          !task.description.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  }, [tasks, filters]);

  // Update filters
  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  // Get task statistics
  const getTaskStats = useCallback(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'Completed').length;
    const inProgress = tasks.filter(task => task.status === 'In Progress').length;
    const notStarted = tasks.filter(task => task.status === 'Not Started').length;
    const highPriority = tasks.filter(task => task.priority === 'High').length;
    const overdue = tasks.filter(task => task.isOverdue && task.status !== 'Completed').length;

    return {
      total,
      completed,
      inProgress,
      notStarted,
      highPriority,
      overdue,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }, [tasks]);

  // Load tasks on mount and when userId changes
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return {
    tasks: filteredTasks(),
    allTasks: tasks,
    loading,
    error,
    filters,
    createTask,
    updateTask,
    deleteTask,
    updateFilters,
    getTaskStats,
    refreshTasks: loadTasks
  };
};
