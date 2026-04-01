// src/LoginPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import { IoArrowBack } from "react-icons/io5";

export default function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false); // Track login success

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      console.log("Login response:", data); // ✅ Debug: check backend response

      if (!response.ok) {
        throw new Error(data.detail || "Login failed");
      }

      // ✅ Save JWT token
      localStorage.setItem("token", data.access_token);

      // ✅ Save full user info correctly
      // Use backend's user object or top-level fields
      const userFromBackend = data.user || data;
      const user = {
        name:
          userFromBackend.name ||
          userFromBackend.fullName ||
          userFromBackend.username ||
          formData.email, // fallback
        email: userFromBackend.email || formData.email,
        phone: userFromBackend.phone || "Not provided",
        age: userFromBackend.age || "Not set",
        skinType: userFromBackend.skinType || "Oily"
      };

      localStorage.setItem("user", JSON.stringify(user));

      // ✅ Remember me support
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }

      // ✅ Show "Go to Homepage" button
      setLoggedIn(true);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="back-arrow" onClick={() => navigate(-1)}>
        <IoArrowBack />
      </div>

      <div className="icon-circle-login">
        <span className="heart-icon">♡</span>
      </div>

      <h1 className="logo-text">LumiSkin</h1>
      <p className="subtitle">
        Welcome back! Sign In to continue your skincare journey.
      </p>

      <form className="form-section" onSubmit={handleSubmit}>
        {error && <div className="error-message">{error}</div>}

        <label style={{textAlign:"left"}}>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label style={{textAlign:"left"}}>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <div className="remember-row">
          <div className="left-remember">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember me</span>
          </div>
          <span className="forgot">Forgot Password?</span>
        </div>

        <button
          type="submit"
          className="primary-btn"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>

        {/* ✅ Go to Homepage button appears after successful login */}
        {loggedIn && (
          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate("/homepage")}
            style={{ marginTop: "10px" }}
          >
            Go to Homepage
          </button>
        )}

        <div className="divider">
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

        <p className="signup-text">
          Don't have an account?{" "}
          <span className="link" onClick={() => navigate("/signup")}>
            Sign up here
          </span>
        </p>
      </form>
    </div>
  );
}
