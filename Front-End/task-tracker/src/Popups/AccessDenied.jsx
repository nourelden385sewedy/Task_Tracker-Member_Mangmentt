import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Popups/AccessDenied.css";

export default function AccessDenied() {
  const navigate = useNavigate();

  return (
    <div className="access-denied-wrapper">
      <div className="access-denied-box">
        <div className="icon">🚫</div>
        <h1>Access Denied</h1>
        <p>
          You do not have permission to access this page.
          <br />
          If you believe this is an error, please contact your administrator.
        </p>
        <button className="close-btn" onClick={() => navigate("/profile")}>
          Close
        </button>
      </div>
    </div>
  );
}
