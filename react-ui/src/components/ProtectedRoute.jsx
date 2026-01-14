// src/components/ProtectedRoute.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { warningAlert } from "../utils/alerts";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      // do side-effects inside useEffect (runs once)
      warningAlert("Please login first!");
      navigate("/login");
    }
  }, [token, navigate]);

  // while redirecting (no token) return null to avoid rendering children
  if (!token) {
    return null;
  }

  return children;
}
