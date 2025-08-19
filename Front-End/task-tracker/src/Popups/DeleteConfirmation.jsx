import React from "react";
import "../Styles/Components/Popup.css";

export default function DeleteConfirmation({ task, onClose, onConfirm }) {
  return (
    <div className="PopupOverlay">
      <div className="PopupContainer" style={{ maxWidth: "500px" }}>
        
        {/* Header */}
        <div className="PopupHeader">
          <h2 className="PopupTitle">Delete Task</h2>
          <button className="PopupClose" onClick={onClose}>✕</button>
        </div>

        {/* Content */}
        <div className="PopupForm">
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <h3 style={{ margin: "0 0 1rem 0", color: "#333" }}>
              Are you sure you want to delete this task?
            </h3>
            <p style={{ color: "#666", margin: "0", lineHeight: "1.5" }}>
              This action cannot be undone. The task "{task?.title}" will be permanently removed.
            </p>
          </div>

          {task && (
            <div style={{ 
              background: "#f8f9fa", 
              padding: "1rem", 
              borderRadius: "8px", 
              border: "1px solid #e9ecef",
              marginBottom: "20px"
            }}>
              <h4 style={{ margin: "0 0 0.5rem 0", color: "#333" }}>Task Details:</h4>
              <p style={{ margin: "0 0 0.5rem 0", color: "#666" }}>
                <strong>Title:</strong> {task.title}
              </p>
              <p style={{ margin: "0 0 0.5rem 0", color: "#666" }}>
                <strong>Status:</strong> {task.status}
              </p>
              <p style={{ margin: "0", color: "#666" }}>
                <strong>Priority:</strong> {task.priority}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="PopupActions">
          <button type="button" className="PopupButton PopupButtonCancel" onClick={onClose}>
            Cancel
          </button>
          <button 
            type="button" 
            className="PopupButton PopupButtonConfirm" 
            onClick={onConfirm}
            style={{ 
              background: "#dc3545",
              boxShadow: "0 4px 15px rgba(220, 53, 69, 0.3)"
            }}
          >
            Delete Task
          </button>
        </div>
      </div>
    </div>
  );
}
