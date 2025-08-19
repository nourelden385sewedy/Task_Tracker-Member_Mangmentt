import React from "react";
import "../Styles/Popups/EditProfile.css";

export default function EditProfile({onClose, onSave}) {

  return (
    <div className="edit-profile-overlay">
      <div className="edit-profile-modal">
        <h2>Edit Profile</h2>
        <form>
          <div className="edit-profile-image">
            <label htmlFor="pfp-upload">
              <img
                src="/placeholder-profile.png"
                alt="Profile Preview"
                className="profile-preview"
              />
              <input
                type="file"
                id="pfp-upload"
                style={{ display: "none" }}
                accept="image/*"
              />
            </label>
          </div>

          <input type="text" name="name" placeholder="Full Name" />
          <input type="email" name="email" placeholder="Email"/>
          <input type="tel" name="phone" placeholder="Phone"/>
          <input type="text" name="department" placeholder="Department"/>

          <select name="role">
            <option value="Engineer">Engineer</option>
            <option value="Teacher">Teacher</option>
          </select>

          <div className="edit-profile-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="save-btn" onClick={onSave}>
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
