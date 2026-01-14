import React, { useState } from "react";
import { successAlert, errorAlert } from "../utils/alerts";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);

    try {
      const response = await fetch("http://127.0.0.1:8003/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
      });

      const data = await response.json();

      if (data.access_token) {
        localStorage.setItem("token", data.access_token);
        successAlert("Login successful!");
        window.location.href = "/";
      } else {
        errorAlert("Invalid email or password!");
      }
    } catch (err) {
      errorAlert("Something went wrong. Try again.");
    }
  };

  return (
    <div className="wrapper">
      <div className="card login-card">
        <h1>🔐 Login</h1>
        <p>Welcome back! Please sign in to continue.</p>

        <form onSubmit={loginUser} className="form-box">

          <input
            type="email"
            placeholder="Email"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="action-btn login-btn">
            Login
          </button>

        </form>
      </div>
    </div>
  );
}
