import React, { useState, useEffect } from "react";
import "../Styles/Components/Popup.css";

const users = ["User 1", "User 2", "User 3"];

export default function EditTask({ task, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    beginDate: "",
    dueDate: "",
    status: "Not Started",
    priority: "Medium",
    effortLevel: "Medium",
    duration: ""
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || "",
        description: task.description || "",
        assignedTo: task.assignedTo || "",
        beginDate: task.beginDate || "",
        dueDate: task.dueDate || "",
        status: task.status || "Not Started",
        priority: task.priority || "Medium",
        effortLevel: task.effortLevel || "Medium",
        duration: task.duration || ""
      });
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...task, ...formData });
  };

  if (!task) return null;

  return (
    <div className="PopupOverlay">
      <div className="PopupContainer">
        
        {/* Header */}
        <div className="PopupHeader">
          <h2 className="PopupTitle">Edit Task</h2>
          <button className="PopupClose" onClick={onClose}>✕</button>
        </div>

        {/* Form */}
        <form className="PopupForm" onSubmit={handleSubmit}>
          <div className="PopupFormRow">
            <div className="PopupFormCol">
              <label className="PopupLabel">Task Title</label>
              <input
                type="text"
                name="title"
                className="PopupInput"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter task title"
                required
              />
            </div>
          </div>

          <div className="PopupFormRow">
            <div className="PopupFormCol">
              <label className="PopupLabel">Description</label>
              <textarea
                name="description"
                className="PopupTextarea"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter task description"
                required
              />
            </div>
          </div>

          <div className="PopupFormRow">
            <div className="PopupFormCol">
              <label className="PopupLabel">Assigned To</label>
              <select
                name="assignedTo"
                className="PopupSelect"
                value={formData.assignedTo}
                onChange={handleChange}
                required
              >
                <option value="">Select a user</option>
                {users.map((u, i) => (
                  <option key={i} value={u}>{u}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Dates */}
          <div className="PopupFormRow">
            <div className="PopupFormCol">
              <label className="PopupLabel">Begin Date</label>
              <input
                type="date"
                name="beginDate"
                className="PopupInput"
                value={formData.beginDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="PopupFormCol">
              <label className="PopupLabel">Due Date</label>
              <input
                type="date"
                name="dueDate"
                className="PopupInput"
                value={formData.dueDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Status, Priority & Effort */}
          <div className="PopupFormRow">
            <div className="PopupFormCol">
              <label className="PopupLabel">Status</label>
              <select
                name="status"
                className="PopupSelect"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Completed</option>
                <option>On Hold</option>
                <option>Cancelled</option>
              </select>
            </div>
            
            <div className="PopupFormCol">
              <label className="PopupLabel">Priority</label>
              <select
                name="priority"
                className="PopupSelect"
                value={formData.priority}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>

            <div className="PopupFormCol">
              <label className="PopupLabel">Effort Level</label>
              <select
                name="effortLevel"
                className="PopupSelect"
                value={formData.effortLevel}
                onChange={handleChange}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>

          <div className="PopupFormRow">
            <div className="PopupFormCol">
              <label className="PopupLabel">Duration</label>
              <input
                type="text"
                name="duration"
                className="PopupInput"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g., 2 weeks, 3 days"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="PopupActions">
            <button type="button" className="PopupButton PopupButtonCancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="PopupButton PopupButtonConfirm">
              Update Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
