import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// استيراد المكونات والصفحات
import Navbar from "./pages/Navbar.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import CompleteProfile from "./pages/CompleteProfile.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Matches from "./pages/Matches.jsx";
import Profile from "./pages/Profile.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import RateExperience from "./pages/RateExperience.jsx";
import Messages from "./pages/Messages.jsx";

// استيراد Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";

// هذا المكون يتحكم في ما يظهر داخل الـ Router
const AppContent = () => {
  const location = useLocation();

  // تحديد الصفحات التي لا يظهر فيها الـ Navbar الموحد
  const hideNavbar = ["/", "/register", "/complete-profile", "/login"].includes(location.pathname);

  return (
    <>
      {/* يظهر الـ Navbar فقط إذا لم تكن في صفحات التسجيل أو اللوجين */}
      {!hideNavbar && <Navbar />}
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/complete-profile" element={<CompleteProfile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/rate" element={<RateExperience />} />
        <Route path="/messages" element={<Messages />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
