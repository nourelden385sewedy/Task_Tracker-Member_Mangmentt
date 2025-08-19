import React, { useState } from "react";
import graduationCap from "../assets/graduationcap.png";
import { useNavigate, Link } from "react-router-dom";
import eye from "../assets/eye.png";
import "../Styles/Pages/Login.css";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div id="loginContainer" className="login__frame">
      <div className="login__icon-frame">
        <img src={graduationCap} className="login__icon" alt="Icon" />
      </div>
      <h1 className="login__title">School Task Manager</h1>
      <h2 className="login__subtitle">Sign in to your account</h2>

      {error && (
        <div className="login__error">
          {error}
        </div>
      )}

      <form id="loginForm" onSubmit={handleSubmit}>
        <div className="login__input-wrapper">
          <input
            type="email"
            required
            placeholder="Email Address"
            className="login__input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="login__input-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            required
            placeholder="Password"
            className="login__input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />
          <img 
            src={eye} 
            className="login__eye-button" 
            alt="Toggle Password"
            onClick={togglePasswordVisibility}
            style={{ cursor: 'pointer' }}
          />
        </div>

        <div className="login__checkbox-row">
          <label>
            <input 
              type="checkbox" 
              className="login__checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span className="login__remember-label">Remember me</span>
          </label>
          <span className="login__forgot-label">Forgot your password?</span>
        </div>

        <button 
          type="submit" 
          className="login__button"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="login__link-container">
        <span className="login__link-text">Don't have an account?</span>
        <Link to="/signup" className="login__link">
          Sign up
        </Link>
      </div>
    </div>
  );
}
