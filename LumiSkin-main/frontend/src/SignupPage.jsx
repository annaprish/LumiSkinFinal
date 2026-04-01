// SignupPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import "./SignupPage.css";

export default function SignupPage() {
  const navigate = useNavigate();
  
  // Form state
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    confirm_password: ""
  });
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Signup failed");
      }

      // Success - navigate to login
      alert("Account created successfully! Please login.");
      navigate("/login");
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <div className="back-arrow" onClick={() => navigate(-1)}>
        <IoArrowBack />
      </div>

      <div className="icon-circle-signup">
        <span className="heart-icon-signup">♡</span>
      </div>

      <h1 className="signup-title">LumiSkin</h1>
      <p className="signup-sub">Create your account and glow with confidence.</p>

      <form className="form-section-signup" onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}
        
        <label style={{display: "block",textAlign:"left"}}>Full Name</label>
        <input
          type="text"
          name="full_name"
          placeholder="Enter your full name"
          value={formData.full_name}
          onChange={handleChange}
          required
        />

        <label style={{display: "block",textAlign:"left"}}>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label style={{display: "block",textAlign:"left"}}>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Create a password"
          value={formData.password}
          onChange={handleChange}
          required
          minLength="8"
        />

        <label style={{display: "block",textAlign:"left"}}>Confirm Password</label>
        <input
          type="password"
          name="confirm_password"
          placeholder="Confirm your password"
          value={formData.confirm_password}
          onChange={handleChange}
          required
        />

        <button 
          type="submit" 
          className="primary-btn-signup"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <div className="divider-signup">
          <span></span> Or continue with <span></span>
        </div>

        <div className="social-row">
  <button
    type="button"
    className="social-btn google"
    onClick={() => window.location.href = "https://accounts.google.com/"}
  >
    <img
      src="https://www.svgrepo.com/show/355037/google.svg"
      alt="google"
    />
    Google
  </button>

  <button
    type="button"
    className="social-btn apple"
    onClick={() => window.location.href = "https://appleid.apple.com/"}
  >
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
      alt="apple"
    />
    Apple
  </button>
</div>

        <p className="signup-text-bottom">
          Already have an account?{" "}
          <span className="link" onClick={() => navigate("/login")}>
            Sign in here
          </span>
        </p>
      </form>
    </div>
  );
}
