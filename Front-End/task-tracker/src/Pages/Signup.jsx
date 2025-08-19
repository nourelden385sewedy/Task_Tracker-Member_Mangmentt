import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import person from "../assets/person.png";
import eye from "../assets/eye.png";
import "../Styles/Pages/Signup.css";
import { useAuth } from "../contexts/AuthContext";

export default function Signup() {
  const navigate = useNavigate();
  const { loading, error } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.firstName.trim()) {
      errors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      errors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    if (!formData.role) {
      errors.role = "Please select a user type";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      // TODO: Implement signup logic
      console.log("Signup data:", formData);
      // For now, just navigate to login
      navigate("/login");
    } catch (error) {
      console.error("Signup failed:", error);
    }
  };

  const togglePasswordVisibility = (field) => {
    if (field === 'password') {
      setShowPassword(!showPassword);
    } else {
      setShowConfirmPassword(!showConfirmPassword);
    }
  };

  return (
    <div id="signupContainer" className="signup__frame">
      <div className="signup__icon-frame">
        <img src={person} className="signup__icon" alt="Icon" />
      </div>

      <h1 className="signup__title">School Task Manager</h1>
      <h2 className="signup__subtitle">Create your account</h2>

      {error && (
        <div className="signup__error">
          {error}
        </div>
      )}

      <form id="signupForm" onSubmit={handleSubmit}>
        <div className="signup__input-wrapper">
          <input
            name="firstName"
            type="text"
            required
            placeholder="First Name"
            className={`signup__input ${formErrors.firstName ? 'error' : ''}`}
            value={formData.firstName}
            onChange={handleInputChange}
            disabled={loading}
          />
          {formErrors.firstName && (
            <span className="signup__error-text">{formErrors.firstName}</span>
          )}
        </div>

        <div className="signup__input-wrapper">
          <input
            name="lastName"
            type="text"
            required
            placeholder="Last Name"
            className={`signup__input ${formErrors.lastName ? 'error' : ''}`}
            value={formData.lastName}
            onChange={handleInputChange}
            disabled={loading}
          />
          {formErrors.lastName && (
            <span className="signup__error-text">{formErrors.lastName}</span>
          )}
        </div>

        <div className="signup__input-wrapper">
          <input
            name="email"
            type="email"
            required
            placeholder="Email"
            className={`signup__input ${formErrors.email ? 'error' : ''}`}
            value={formData.email}
            onChange={handleInputChange}
            disabled={loading}
          />
          {formErrors.email && (
            <span className="signup__error-text">{formErrors.email}</span>
          )}
        </div>

        <div className="signup__input-wrapper">
          <input
            name="phone"
            type="tel"
            required
            placeholder="Phone Number"
            className={`signup__input ${formErrors.phone ? 'error' : ''}`}
            value={formData.phone}
            onChange={handleInputChange}
            disabled={loading}
          />
          {formErrors.phone && (
            <span className="signup__error-text">{formErrors.phone}</span>
          )}
        </div>

        <div className="signup__input-wrapper">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="Password"
            className={`signup__input ${formErrors.password ? 'error' : ''}`}
            value={formData.password}
            onChange={handleInputChange}
            disabled={loading}
          />
          <img
            src={eye}
            className="signup__eye-button"
            alt="Toggle Password"
            onClick={() => togglePasswordVisibility('password')}
            style={{ cursor: 'pointer' }}
          />
          {formErrors.password && (
            <span className="signup__error-text">{formErrors.password}</span>
          )}
        </div>

        <div className="signup__input-wrapper">
          <input
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            required
            placeholder="Confirm Password"
            className={`signup__input ${formErrors.confirmPassword ? 'error' : ''}`}
            value={formData.confirmPassword}
            onChange={handleInputChange}
            disabled={loading}
          />
          <img
            src={eye}
            className="signup__eye-button"
            alt="Toggle Password"
            onClick={() => togglePasswordVisibility('confirmPassword')}
            style={{ cursor: 'pointer' }}
          />
          {formErrors.confirmPassword && (
            <span className="signup__error-text">{formErrors.confirmPassword}</span>
          )}
        </div>

        <div className="signup__select-wrapper">
          <select 
            name="role" 
            className={`signup__selectbox ${formErrors.role ? 'error' : ''}`}
            required
            value={formData.role}
            onChange={handleInputChange}
            disabled={loading}
          >
            <option value="" disabled>Select User Type</option>
            <option value="1">Student</option>
            <option value="2">Teacher</option>
            <option value="3">Administrator</option>
          </select>
          {formErrors.role && (
            <span className="signup__error-text">{formErrors.role}</span>
          )}
        </div>

        <button 
          type="submit" 
          className="signup__button"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>

      <div className="signup__link-container">
        <span className="signup__link-text">Already have an account?</span>
        <Link to="/login" className="signup__link">Sign In</Link>
      </div>
    </div>
  );
}
