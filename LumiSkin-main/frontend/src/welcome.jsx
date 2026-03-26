// src/HomePage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function WelcomePage() {
  const navigate = useNavigate();

  const goToLoginPage = () => navigate("/login");
  const goToSignupPage = () => navigate("/signup");



return (
    <div className="lm-app">
      <main className="lm-main">
        <section className="lm-hero-card">
          <div className="lm-hero-header">
            <h2 className="lm-hero-title">LumiSkin</h2>
            <p className="lm-hero-subtitle">Your Personal Skincare Journey</p>
          </div>

          <div className="lm-hero-inner">
            <div className="lm-hero-icon-wrap">
              <div className="lm-hero-icon">
                <span>♡</span>
              </div>
            </div>

            <h3 className="lm-hero-heading">Welcome to LumiSkin</h3>
            <p className="lm-hero-text">
              Discover your perfect skincare routine with personalized
              recommendations, track your progress, and connect with expert
              dermatologists.
            </p>

            <button className="lm-btn lm-btn-primary" onClick={goToLoginPage}>
              Get Started
            </button>

            <button className="lm-btn lm-btn-outline" onClick={goToSignupPage}>
              Create Account
            </button>
          </div>
        </section>
        </main>
        </div>
        
        );
    }