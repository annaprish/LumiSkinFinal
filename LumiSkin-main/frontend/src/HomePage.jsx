// src/HomePage.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

export default function HomePage() {
  const navigate = useNavigate();

  // ✅ State to hold the logged-in user's name
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // ✅ Get user info from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);

      // ✅ Use name, fullName, or username, fallback to email if nothing
      const name =
        user.name ||
        user.fullName ||
        user.username ||
        user.email ||
        "User";

      setUserName(name);
    }
  }, []);

  // ✅ Navigation functions
  const goToProfile = () => navigate("/profile");
  const goToRoutine = () => navigate("/routine");
  const goToHome = () => navigate("/");
  const goToProgress = () => navigate("/progress");
  const goToShop = () => navigate("/shop");
  const goToDoctors = () => navigate("/doctors");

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

            
            {userName && (
              <h2 className="lm-welcome-heading">Welcome, {userName}!</h2>
            )}

            <h3 className="lm-hero-heading">Welcome to LumiSkin</h3>
            <p className="lm-hero-text">
              Discover your perfect skincare routine with personalized
              recommendations, track your progress, and connect with expert
              dermatologists.
            </p>
          </div>
        </section>

        <section className="lm-quick-actions">
          <div className="lm-qa-card" onClick={goToProfile}>
            <div className="lm-qa-icon profile">
              <span>👤</span>
            </div>
            <span className="lm-qa-label">Profile</span>
          </div>

          <div className="lm-qa-card" onClick={goToRoutine}>
            <div className="lm-qa-icon routine">
              <span>📅</span>
            </div>
            <span className="lm-qa-label">Routine</span>
          </div>
        </section>
      </main>

      <nav className="lm-bottom-nav">
        <button className="lm-nav-item" onClick={goToHome}>
          <span className="lm-nav-icon">⌂</span>
          <span className="lm-nav-label">Home</span>
        </button>

        <button className="lm-nav-item" onClick={goToProgress}>
          <span className="lm-nav-icon">🧘</span>
          <span className="lm-nav-label">Daily Care</span>
        </button>

        <button className="lm-nav-item" onClick={goToShop}>
          <span className="lm-nav-icon">🛒</span>
          <span className="lm-nav-label">Shop</span>
        </button>

        <button className="lm-nav-item" onClick={goToDoctors}>
          <span className="lm-nav-icon">❤</span>
          <span className="lm-nav-label">Doctors</span>
        </button>

        <button className="lm-nav-item" onClick={goToProfile}>
          <span className="lm-nav-icon">👤</span>
          <span className="lm-nav-label">Profile</span>
        </button>
      </nav>
    </div>
  );
}
