import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import WelcomePage from "./welcome";
import HomePage from "./HomePage";
import LoginPage from "./LoginPage";
import SignupPage from "./SignupPage";

import Profile from "./Profile";
import ProgressTracker from "./ProgressTracker";
import Shop from "./Shop";
import Dermatologists from "./Dermatologists";
import Routine from "./Routine";

import DailyCare from "./ProgressTracker";



export default function App() {
  return (
    
    <Routes>

      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/homepage" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/routine" element={<Routine/>} />
      <Route path="/progress" element={<DailyCare />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/doctors" element={<Dermatologists />} />
    </Routes>
    
  );
}
