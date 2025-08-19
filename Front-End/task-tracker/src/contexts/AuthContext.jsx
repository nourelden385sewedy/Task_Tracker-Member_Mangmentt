import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockDataService } from '../services/mockDataService.js';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize user on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Check if user is stored in localStorage (for persistence)
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
        } else {
          // For development, use mock user
          const mockUser = await mockDataService.getCurrentUser();
          setUser(mockUser);
          localStorage.setItem('user', JSON.stringify(mockUser));
        }
      } catch (err) {
        console.error('Error initializing auth:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login function
  const login = async (credentials) => {
    try {
      setError(null);
      setLoading(true);
      
      // For development, simulate login
      const mockUser = await mockDataService.getCurrentUser();
      
      // In production, this would call the actual API
      // const response = await ApiService.login(credentials);
      // const { user: userData, token } = response;
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      return mockUser;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      // In production, this would call the actual API
      // await ApiService.logout();
      
      setUser(null);
      localStorage.removeItem('user');
      localStorage.removeItem('authToken');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  // Update user profile
  const updateProfile = async (updates) => {
    try {
      setError(null);
      
      // For development, update mock user
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // In production, this would call the actual API
      // const response = await ApiService.updateUser(user.id, updates);
      // setUser(response);
      
      return updatedUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Check if user has permission
  const hasPermission = (requiredRole) => {
    if (!user) return false;
    return user.role >= requiredRole;
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return user !== null;
  };

  const value = {
    user,
    loading,
    error,
    login,
    logout,
    updateProfile,
    hasPermission,
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
