import React from "react";
import { useNavigate } from "react-router-dom";
import "./welcome.css";

export default function WelcomePage() {
  const navigate = useNavigate();

  const goToLoginPage = () => navigate("/login");
  const goToSignupPage = () => navigate("/signup");

  return (
    <div className="welcome-container">
      <div className="welcome-card">
        
        <h1 className="welcome-logo">LumiSkin</h1>
        <p className="welcome-tagline">Your Personal Skincare Journey</p>

        <div className="welcome-icon-circle">
          <span>♡</span>
        </div>

        <h2 className="welcome-heading">Welcome to LumiSkin</h2>

        <p className="welcome-description">
          Discover your perfect skincare routine with personalized
          recommendations and connect with expert dermatologists.
        </p>

        <button
          className="welcome-btn primary"
          onClick={goToLoginPage}
        >
          Get Started
        </button>

        <button
          className="welcome-btn secondary"
          onClick={goToSignupPage}
        >
          Create Account
        </button>

      </div>
    </div>
  );
}