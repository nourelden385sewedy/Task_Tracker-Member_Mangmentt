import React, { useState } from "react";
import { X } from "lucide-react";
import "../Styles/Popups/ViewTask.css";

export default function ViewTask({ task, onClose, onStatusChange, onMarkDone }) {
  const [status, setStatus] = useState(task.status);

  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    onStatusChange(newStatus);
  };

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <button className="close-btn" onClick={onClose}>
          <X size={20} />
        </button>
        <h2 className="popup-title">Task Details</h2>

        <div className="task-detail">
          <strong>Title:</strong> {task.title}
        </div>
        <div className="task-detail">
          <strong>Description:</strong> {task.description}
        </div>
        <div className="task-detail">
          <strong>Assigned By:</strong> {task.assignedBy}
        </div>
        <div className="task-detail">
          <strong>Assigned To:</strong> {task.assignedTo}
        </div>
        <div className="task-detail">
          <strong>Begin Date:</strong> {task.beginDate}
        </div>
        <div className="task-detail">
          <strong>Due Date:</strong> {task.dueDate}
        </div>
        <div className="task-detail">
          <strong>Duration:</strong> {task.duration}
        </div>
        <div className="task-detail">
          <strong>Effort Level:</strong> {task.effortLevel}
        </div>

        <div className="task-detail">
          <strong>Status:</strong>
          <select value={status} onChange={handleStatusChange}>
            <option>Not Started</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>

        <button
          className="mark-done-btn"
          onClick={() => {
            setStatus("Completed");
            onMarkDone();
          }}
        >
          Mark as Done
        </button>
      </div>
    </div>
  );
}
