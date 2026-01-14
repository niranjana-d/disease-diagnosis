import React, { useState } from "react";
import { successAlert, errorAlert } from "../utils/alerts";
import "./Register.css";

export default function Register() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8003/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, password }),
      });

      const data = await response.json();

      if (data.message) {
        successAlert("Registration successful!");
        window.location.href = "/login";
      } else {
        errorAlert("Registration failed!");
      }
    } catch (err) {
      alert("Error: " + err);
    }
  };

  return (
    <div className="wrapper">
      <div className="card register-card">
        <h1>📝 Signup</h1>
        <p>Create your account to continue.</p>

        <form onSubmit={registerUser} className="form-box">
          <input
            type="email"
            className="input-field"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            className="input-field"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            type="password"
            className="input-field"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="action-btn register-btn">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
