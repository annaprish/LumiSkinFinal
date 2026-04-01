import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Routine.css";

export default function Routine() {
  const navigate = useNavigate();

  // ✅ Default routine (your original)
  const defaultRoutine = {
    morning: [
      
    ],
    afternoon: [
      
    ],
    night: [
      
    ],
  };

  const [routines, setRoutines] = useState(defaultRoutine);
  const [activeTab, setActiveTab] = useState("morning");
  const [showCongrats, setShowCongrats] = useState(false);


  // ✅ Load shop-added items from localStorage and merge
  useEffect(() => {
    const stored =
  JSON.parse(localStorage.getItem("routine")) || {
    morning: [],
    afternoon: [],
    night: [],
  };


    const merged = {
      morning: [...defaultRoutine.morning],
      afternoon: [...defaultRoutine.afternoon],
      night: [...defaultRoutine.night],
    };

    ["morning", "afternoon", "night"].forEach((time) => {
      if (stored[time]) {
        stored[time].forEach((item) => {
          merged[time].push({
            id: item.id,
            title: item.title,
            brand: item.brand,
            time: "1 min",
            desc: "Added from shop",
            done: false,
            img: item.img,
            link: item.link,
          });
        });
      }
    });

    setRoutines(merged);
  }, []);

  const currentSteps = routines[activeTab];

  // ✅ Toggle + save done state
  const toggleStep = (stepId) => {
    setRoutines((prev) => {
      const updated = {
        ...prev,
        [activeTab]: prev[activeTab].map((step) =>
          step.id === stepId ? { ...step, done: !step.done } : step
        ),
      };

      localStorage.setItem("routine_state", JSON.stringify(updated));
      return updated;
    });
  };

  const completeAllSteps = () => {
  setRoutines((prev) => {
    const updated = {
      ...prev,
      [activeTab]: prev[activeTab].map((step) => ({
        ...step,
        done: true,
      })),
    };

    localStorage.setItem("routine_state", JSON.stringify(updated));
    return updated;
  });

  setShowCongrats(true);

  setTimeout(() => {
    setShowCongrats(false);
  }, 2000);
};

const deleteStep = (stepId) => {
  setRoutines((prev) => {
    const updatedTab = prev[activeTab].filter(
      (step) => step.id !== stepId
    );

    const updated = {
      ...prev,
      [activeTab]: updatedTab,
    };

    localStorage.setItem("routine", JSON.stringify(updated));
    return updated;
  });
};



  const getTitle = () => {
    if (activeTab === "morning") return "Morning Routine";
    if (activeTab === "afternoon") return "Afternoon Routine";
    if (activeTab === "night") return "Night Routine";
    return "Routine";
  };

  return (
    <div className="routine-page">
      <div className="routine-card">

        {/* HEADER */}
        <header className="rt-header">
          <div className="rt-back" onClick={() => navigate(-1)}>
            ←
          </div>
          <h2>Daily Routine</h2>
          <div style={{ width: "22px" }}></div>
        </header>

        {/* TABS */}
        <div className="rt-tabs">
          <div
            className={`rt-tab ${activeTab === "morning" ? "active" : ""}`}
            onClick={() => setActiveTab("morning")}
          >
            Morning
          </div>
          <div
            className={`rt-tab ${activeTab === "afternoon" ? "active" : ""}`}
            onClick={() => setActiveTab("afternoon")}
          >
            Afternoon
          </div>
          <div
            className={`rt-tab ${activeTab === "night" ? "active" : ""}`}
            onClick={() => setActiveTab("night")}
          >
            Night
          </div>
        </div>

        {/* ROUTINE CARD */}
        <div className="rt-card">
          <div className="rt-title">{getTitle()}</div>
          {showCongrats && (
  <div className="rt-congrats">Good Job 🎉</div>
)}


          {currentSteps.map((step) => (
            <StepItem
              key={`${activeTab}-${step.id}`}
              step={step}
              toggleStep={() => toggleStep(step.id)}
              deleteStep={() => deleteStep(step.id)}
            />
          ))}
        </div>

        <button className="rt-footer-btn" onClick={completeAllSteps}>
  Complete All Steps
</button>

      </div>
    </div>
  );
}

/* STEP ITEM */
function StepItem({ step, toggleStep,deleteStep }) {
  return (
    <div className={`rt-task ${step.done ? "done" : ""}`}>
      {/* CHECK */}
      <div
        className={`rt-check ${step.done ? "checked" : ""}`}
        onClick={toggleStep}
      >
        {step.done && "✓"}
      </div>

      {/* DETAILS */}
      <div className="rt-task-details" onClick={toggleStep}>
        <div className="rt-task-title-row">
          <span className="rt-task-title">{step.title}</span>
          <span className="rt-task-time">{step.time}</span>
        </div>
        <div className="rt-task-brand">{step.brand}</div>
        <div className="rt-task-desc">{step.desc}</div>
      </div>

      {/* ✅ DELETE BUTTON — ADD HERE */}
      <button className="rt-delete" onClick={deleteStep}>
        ✕
      </button>
    </div>
  );
}
