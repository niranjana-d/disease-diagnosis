import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSun, FiMoon } from "react-icons/fi";
import { ThemeContext } from "../context/ThemeContext";
import { useContext } from "react";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem("token"));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
    navigate("/login");
  };
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="navbar">
      {!loggedIn && (
        <>
          <button className="nav-btn login" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="nav-btn register" onClick={() => navigate("/register")}>
            Register
          </button>
          <button className="theme-btn" onClick={toggleTheme}>
            {theme === "light" ? <FiMoon size={20}/> : <FiSun size={20}/>}
          </button>
        </>
      )}

      {loggedIn && (
        <button className="nav-btn logout" onClick={logout}>
          Logout
        </button>
      )}
    </div>
  );
}
