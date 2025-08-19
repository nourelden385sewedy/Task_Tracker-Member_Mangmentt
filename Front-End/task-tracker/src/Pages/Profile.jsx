import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaBriefcase, FaCalendarAlt, FaUser, FaSignOutAlt } from "react-icons/fa";
import "../Styles/Pages/Profile.css";
import EditProfile from "../Popups/EditProfile";
import { useAuth } from "../contexts/AuthContext";
import { useTasks } from "../hooks/useTasks";
import { formatDate, getRelativeTime } from "../utils/helpers";

export default function Profile() {
  const { user, logout } = useAuth();
  const { tasks, loading: tasksLoading } = useTasks(user?.id);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      // Navigation will be handled by the auth context
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (!user) {
    return <div className="loading">Loading profile...</div>;
  }

  const getUserRoleName = (role) => {
    switch (role) {
      case 1: return "Student";
      case 2: return "Teacher";
      case 3: return "Administrator";
      default: return "Unknown";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed": return "completed";
      case "In Progress": return "in-progress";
      case "Not Started": return "not-started";
      default: return "not-started";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High": return "high";
      case "Medium": return "medium";
      case "Low": return "low";
      default: return "medium";
    }
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-header">
        <h1 className="page-title">My Profile</h1>
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Profile Card */}
      <div className="profile-card">
        <div className="avatar-section">
          <div className="avatar-circle">
            {user.profilePicture ? (
              <img src={user.profilePicture} alt="Profile" className="avatar-image" />
            ) : (
              <FaUser className="avatar-icon" />
            )}
          </div>
          <span className="role-badge">{getUserRoleName(user.role)}</span>
        </div>

        <div className="profile-details">
          <h2 className="profile-name">{user.name}</h2>
          <div className="profile-info">
            <div><FaEnvelope className="icon" /> <span>Email</span></div>
            <div className="light-text">{user.email}</div>

            <div><FaBriefcase className="icon" /> <span>Department</span></div>
            <div className="light-text">{user.department || "Not specified"}</div>
          </div>
        </div>

        <div className="profile-details">
          <div><FaPhone className="icon" /> <span>Phone</span></div>
          <div className="light-text">{user.phoneNumber || "Not specified"}</div>

          <div><FaCalendarAlt className="icon" /> <span>Join Date</span></div>
          <div className="light-text">{formatDate(user.joinedDate)}</div>
        </div>

        <button
          className="edit-profile-btn"
          onClick={() => setIsEditOpen(true)}
        >
          Edit Profile
        </button>
      </div>

      {/* Tasks Section */}
      <div className="tasks-header">
        <h2 className="tasks-title">Your Tasks</h2>
        <span className="task-count">{tasks.length} Tasks</span>
      </div>

      {tasksLoading ? (
        <div className="loading">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="no-tasks">
          <p>No tasks assigned yet.</p>
        </div>
      ) : (
        <table className="tasks-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Assigned By</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id} className="clickable-task-row">
                <td>
                  <div className="task-title">{task.title}</div>
                  <div className="task-desc">{task.description}</div>
                </td>
                <td>
                  <span className={`status ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                </td>
                <td>
                  <span className={`priority ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </td>
                <td>
                  <div className="due-date">
                    {task.dueDate ? formatDate(task.dueDate) : "No due date"}
                  </div>
                  {task.dueDate && (
                    <div className="weeks">
                      {getRelativeTime(task.dueDate)}
                    </div>
                  )}
                </td>
                <td>{task.assignedBy || "System"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Edit Profile Popup */}
      {isEditOpen && (
        <EditProfile 
          user={user} 
          onClose={() => setIsEditOpen(false)} 
        />
      )}
    </div>
  );
}
