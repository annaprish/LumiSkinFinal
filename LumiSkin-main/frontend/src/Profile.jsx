import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import "./Profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [skinResult, setSkinResult] = useState(null);
  const [user, setUser] = useState(null);

  // ✅ Load logged-in user from backend
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://192.168.0.130:8000/api/users/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error("Failed to load user", err);
      }
    };

    fetchUser();
  }, []);

  // ✅ Update skin type in backend
  const updateSkinType = async (type) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://192.168.0.130:8000/api/users/skin-type", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ skinType: type }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.detail);

      setUser(data);
    } catch (err) {
      console.error("Skin update failed", err);
    }
  };

  const skinResults = {
    dry: {
      title: "Skin Type: Dry",
      desc: `Your blotting paper remained clean.
Your skin may feel tight and flaky.
Moisturizer and hydration are essential.`,
    },
    oily: {
      title: "Skin Type: Oily",
      desc: `Oil appeared on all areas.
Your skin produces excess sebum.
Use oil-control products.`,
    },
    combo: {
      title: "Skin Type: Combination",
      desc: `Oil appeared mainly in T-zone.
Balance care for oily & dry areas.`,
    },
    normal: {
      title: "Skin Type: Normal",
      desc: `Very little oil detected.
Your skin is well balanced.`,
    },
  };

  if (!user) {
    return <p style={{ textAlign: "center" }}>Loading profile...</p>;
  }

  return (
    <div className="pf-page">
      <div className="pf-container">
        <div className="pf-card">

          {/* Header */}
          <div className="pf-card-header">
            <IoArrowBack className="pf-back" onClick={() => navigate(-1)} />
            <h2 className="pf-title">Profile</h2>
          </div>

          {/* Tabs */}
          <div className="pf-tabs">
            <button
              className={`pf-tab ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              Profile
            </button>
            <button
              className={`pf-tab ${activeTab === "skinTest" ? "active" : ""}`}
              onClick={() => setActiveTab("skinTest")}
            >
              Skin Test
            </button>
          </div>

          {/* PROFILE TAB */}
          {activeTab === "profile" && (
            <>
              <div className="pf-user">
                <div className="pf-avatar">
                  <div className="pf-avatar-circle">👤</div>
                </div>
                <h3>{user.full_name}</h3>
                <p>{user.email}</p>
              </div>

              <hr />

              <h4 className="pf-section-title">Personal Information</h4>

              <div className="pf-row">
                <span>Full Name</span>
                <span>{user.full_name}</span>
              </div>

              <div className="pf-row">
                <span>Email</span>
                <span>{user.email}</span>
              </div>

              <div className="pf-row">
                <span>Skin Type</span>
                <span>{user.skinType || "Not set"}</span>
              </div>
            </>
          )}

          {/* SKIN TEST TAB */}
          {activeTab === "skinTest" && (
            <>
              <div className="skin-test-card">
                <h4>📄 Blotting Paper Skin Test</h4>
                <p className="pf-desc">
                  This simple test helps determine your true skin type.
                </p>

                <div className="skin-btn-group">
                  <button
                    onClick={() => {
                      setSkinResult("dry");
                      updateSkinType("Dry");
                    }}
                  >
                    No Oil on Paper
                  </button>

                  <button
                    onClick={() => {
                      setSkinResult("oily");
                      updateSkinType("Oily");
                    }}
                  >
                    Oil on All Areas
                  </button>

                  <button
                    onClick={() => {
                      setSkinResult("combo");
                      updateSkinType("Combination");
                    }}
                  >
                    Oil on T-Zone Only
                  </button>

                  <button
                    onClick={() => {
                      setSkinResult("normal");
                      updateSkinType("Normal");
                    }}
                  >
                    Very Little Oil
                  </button>
                </div>
              </div>

              {skinResult && (
                <div className="skin-result">
                  <h4>{skinResults[skinResult].title}</h4>
                  <p>{skinResults[skinResult].desc}</p>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
