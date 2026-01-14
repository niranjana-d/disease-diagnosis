import React, { useEffect, useState } from "react";
import "./History.css";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      window.location.href = "/login";
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8003/history", {
        headers: { Authorization: "Bearer " + token },
      });

      const data = await response.json();
      setLoading(false);

      if (!Array.isArray(data)) {
        setHistory(null);
      } else {
        setHistory(data);
      }
    } catch (err) {
      alert("Error: " + err);
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      <div className="card history-card">
        <h1>📜 My Diagnosis History</h1>
        <p className="subtext">View all your plant, animal, and human diagnosis records.</p>

        {loading && <p className="loading">Loading history...</p>}

        {!loading && history === null && (
          <p className="error">⚠️ Unable to load history. Please try again later.</p>
        )}

        {!loading && history?.length === 0 && (
          <p className="no-history">No history found.</p>
        )}

        <div className="history-list">
          {history?.map((h, index) => (
            <div className="history-item" key={index}>
              <p><strong>Category:</strong> {h.category}</p>
              <p><strong>Disease:</strong> {h.prediction}</p>
              <p><strong>Time:</strong> {new Date(h.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
