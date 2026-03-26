// src/DailyCare.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Routine.css";
import "./ProgressTracker.css";

export default function DailyCare() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("streak");

  const year = 2026;
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const [monthIndex, setMonthIndex] = useState(new Date().getMonth());
  const [checkedDates, setCheckedDates] = useState([]);

  /* ---------------- Calendar Logic ---------------- */
  const toggleDate = (day) => {
    if (!day) return;

    const key = `${monthIndex}-${day}`;

    setCheckedDates(prev =>
      prev.includes(key)
        ? prev.filter(d => d !== key)
        : [...prev, key]
    );
  };

  const getMonthData = (year, month) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    return [
      ...Array(firstDay).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
  };

  const monthDays = getMonthData(year, monthIndex);

  /* ---------------- Scores ---------------- */
  const monthlyScore = checkedDates.filter(d =>
    d.startsWith(`${monthIndex}-`)
  ).length;

  const streakScore = checkedDates.length;

  /* ---------------- UI ---------------- */
  return (
    <div className="routine-page">
      <div className="routine-card">

        {/* HEADER */}
        <header className="rt-header">
          <div className="rt-back" onClick={() => navigate(-1)}>
            ←
          </div>
          <h2>Daily Care</h2>
          <div style={{ width: "22px" }}></div>
        </header>

        {/* TABS */}
        <div className="rt-tabs">
          <div
            className={`rt-tab ${tab === "streak" ? "active" : ""}`}
            onClick={() => setTab("streak")}
          >
            Streak
          </div>

          <div
            className={`rt-tab ${tab === "diary" ? "active" : ""}`}
            onClick={() => setTab("diary")}
          >
            Diary
          </div>

          <div
            className={`rt-tab ${tab === "insights" ? "active" : ""}`}
            onClick={() => setTab("insights")}
          >
            Insights
          </div>
        </div>

        {/* MAIN CARD */}
        <div className="rt-card">

          {/* ================= STREAK TAB ================= */}
          {tab === "streak" && (
            <>
              <div className="dc-month-header">
                <span
                  className={`dc-arrow ${monthIndex === 0 ? "disabled" : ""}`}
                  onClick={() =>
                    monthIndex > 0 && setMonthIndex(m => m - 1)
                  }
                >
                  ‹
                </span>

                <div className="rt-title">
                  {months[monthIndex]} {year}
                </div>

                <span
                  className={`dc-arrow ${monthIndex === 11 ? "disabled" : ""}`}
                  onClick={() =>
                    monthIndex < 11 && setMonthIndex(m => m + 1)
                  }
                >
                  ›
                </span>
              </div>

              <div className="dc-score-card">
                🔥 {monthlyScore} Day Streak This Month
              </div>

              <div className="dc-calendar-grid">
                {monthDays.map((day, idx) => {
                  const key = `${monthIndex}-${day}`;

                  return (
                    <div
                      key={idx}
                      className={`dc-day ${
                        day && checkedDates.includes(key) ? "active" : ""
                      }`}
                      onClick={() => toggleDate(day)}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* ================= DIARY TAB ================= */}
          {tab === "diary" && (
            <>
              <div className="rt-title">Skin Diary</div>

              <div className="dc-section">
                <div className="dc-label">How are you feeling today?</div>
                <div className="dc-mood-row">
                  {["😊", "😌", "😐", "😔", "😩"].map((emoji, index) => (
                    <span key={index} className="dc-mood">
                      {emoji}
                    </span>
                  ))}
                </div>
              </div>

              <div className="dc-section">
                <div className="dc-label">Skin Condition</div>
                <div className="dc-tags">
                  {["Glowing ✨", "Dry 🌵", "Oily 💧", "Breakout 🔴", "Calm 🌸"]
                    .map((tag, i) => (
                      <span key={i} className="dc-tag">
                        {tag}
                      </span>
                    ))}
                </div>
              </div>

              <div className="dc-section">
                <div className="dc-label">Glow Rating</div>
                <div className="dc-stars">
                  {"★★★★★".split("").map((star, i) => (
                    <span key={i} className="dc-star">★</span>
                  ))}
                </div>
              </div>

              <textarea
                className="dc-textarea"
                placeholder="Write about your skin today..."
              />

              <button
                className="rt-footer-btn"
                style={{ marginTop: "14px" }}
              >
                Save Entry
              </button>
            </>
          )}

          {/* ================= INSIGHTS TAB ================= */}
          {tab === "insights" && (
            <>
              <div className="rt-title">Your Progress</div>

              <div className="dc-insight-grid">
                <div className="dc-insight-card">
                  <div className="dc-insight-value">
                    {checkedDates.length}
                  </div>
                  <div className="dc-insight-label">Total Days</div>
                </div>

                <div className="dc-insight-card">
                  <div className="dc-insight-value">
                    🔥 {streakScore}
                  </div>
                  <div className="dc-insight-label">Current Streak</div>
                </div>
              </div>

              <div className="dc-progress-section">
                <div className="dc-progress-label">
                  This Month: {monthlyScore} days
                </div>

                <div className="dc-progress-bar">
                  <div
                    className="dc-progress-fill"
                    style={{
                      width: `${(monthlyScore / 30) * 100}%`
                    }}
                  ></div>
                </div>
              </div>

              <p className="dc-insight-sub">
                Consistency builds glow. Keep going 💖
              </p>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
