import React, { useEffect, useState } from "react";
import "./Home.css";
import { FiLogIn, FiUserPlus, FiLogOut } from "react-icons/fi";
import { GiPlantRoots } from "react-icons/gi";
import { FaDog, FaUserMd, FaHistory } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate(); // <-- FIXED

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    setIsLoggedIn(false);
  };

  return (
    <section className="home-wrapper">
      <div className="home-card">
        <h1 className="title">Disease Diagnosis Portal</h1>
        <p className="subtitle">Choose a diagnosis category to continue:</p>

        <div className="button-group">

          <button className="diagnosis-btn" onClick={() => navigate("/plant")}>
            <GiPlantRoots size={22} /> Plant Diagnosis
          </button>

          <button className="diagnosis-btn" onClick={() => navigate("/animal")}>
            <FaDog size={22} /> Animal Diagnosis
          </button>

          <button className="diagnosis-btn" onClick={() => navigate("/human")}>
            <FaUserMd size={22} /> Human Diagnosis
          </button>

          <button className="diagnosis-btn" onClick={() => navigate("/history")}>
            <FaHistory size={22} /> My Diagnosis History
          </button>

        </div>
      </div>
    </section>
  );
}
