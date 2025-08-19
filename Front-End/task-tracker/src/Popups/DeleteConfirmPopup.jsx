// DeleteConfirmPopup.jsx
import React from "react";
import "../Styles/Pages/Members.css"


export default function DeleteConfirmPopup({ userName, onClose, onConfirm }) {
  return (
    <div className="modal-backdrop">
      <div className="modal white-modal delete-modal">
        <h3 className="delete-title">Confirm Delete</h3>
        <p>
          Are you sure you want to delete <b>{userName}</b>? This action cannot
          be undone.
        </p>
        <div className="form-buttons">
          <button className="btn btn-danger" onClick={onConfirm}>
            Delete
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
