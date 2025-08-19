import React, { useState, useEffect } from "react";
import "../Styles/Pages/Notifications.css";
import { FaCheckCircle, FaExclamationCircle, FaBell, FaTrash } from "react-icons/fa";
import { IoIosAlarm, IoIosWarning, IoMdTime } from "react-icons/io";
import { FiCircle } from "react-icons/fi";
import { mockDataService } from "../services/mockDataService";
import { useAuth } from "../contexts/AuthContext";
import { formatDate, getRelativeTime } from "../utils/helpers";

export default function Notifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const userNotifications = await mockDataService.getNotificationsByUser(user.id);
      setNotifications(userNotifications);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    try {
      const promises = notifications
        .filter(notif => !notif.read)
        .map(notif => mockDataService.markNotificationAsRead(notif.id));
      
      await Promise.all(promises);
      await loadNotifications(); // Reload to get updated state
    } catch (err) {
      console.error("Error marking notifications as read:", err);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await mockDataService.markNotificationAsRead(notificationId);
      await loadNotifications(); // Reload to get updated state
    } catch (err) {
      console.error("Error marking notification as read:", err);
    }
  };

  const deleteNotification = async (notificationId) => {
    try {
      await mockDataService.deleteNotification(notificationId);
      await loadNotifications(); // Reload to get updated state
    } catch (err) {
      console.error("Error deleting notification:", err);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'task_assigned':
        return <FaBell className="notification-icon task-assigned" />;
      case 'task_completed':
        return <FaCheckCircle className="notification-icon task-completed" />;
      case 'task_overdue':
        return <IoIosWarning className="notification-icon task-overdue" />;
      case 'system_update':
        return <FaExclamationCircle className="notification-icon system-update" />;
      default:
        return <FiCircle className="notification-icon" />;
    }
  };

  const getNotificationTypeLabel = (type) => {
    switch (type) {
      case 'task_assigned':
        return 'Task Assigned';
      case 'task_completed':
        return 'Task Completed';
      case 'task_overdue':
        return 'Task Overdue';
      case 'system_update':
        return 'System Update';
      default:
        return 'Notification';
    }
  };

  if (loading) {
    return <div className="loading">Loading notifications...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h2>Notifications</h2>
        <div className="notifications-actions">
          {unreadCount > 0 && (
            <button className="mark-read" onClick={markAllAsRead}>
              Mark all as read
            </button>
          )}
          <span className="notification-count">
            {unreadCount} unread
          </span>
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="no-notifications">
          <FaBell className="no-notifications-icon" />
          <p>No notifications yet</p>
          <span>You're all caught up!</span>
        </div>
      ) : (
        <div className="notifications-list">
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`notification-item ${notification.read ? 'read' : 'unread'}`}
            >
              <div className="notification-content">
                <div className="notification-header">
                  {getNotificationIcon(notification.type)}
                  <div className="notification-info">
                    <div className="notification-title">
                      {notification.title}
                    </div>
                    <div className="notification-type">
                      {getNotificationTypeLabel(notification.type)}
                    </div>
                  </div>
                  <div className="notification-time">
                    {getRelativeTime(notification.date)}
                  </div>
                </div>
                
                <div className="notification-description">
                  {notification.description}
                </div>
                
                <div className="notification-footer">
                  <span className="notification-date">
                    {formatDate(notification.date)}
                  </span>
                  
                  <div className="notification-actions">
                    {!notification.read && (
                      <button 
                        className="mark-read-btn"
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                      >
                        <FaCheckCircle />
                      </button>
                    )}
                    <button 
                      className="delete-btn"
                      onClick={() => deleteNotification(notification.id)}
                      title="Delete notification"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
