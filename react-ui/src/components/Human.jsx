import React, { useState } from "react";
import { successAlert, errorAlert, warningAlert } from "../utils/alerts";
import "./Human.css";

export default function Human() {
  const [result, setResult] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);



  // 📷 Capture image using camera
  const captureImage = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.capture = "environment";

    input.onchange = () => {
      const file = input.files[0];
      setSelectedImage(file);
      if (file) {
        setPreviewUrl(URL.createObjectURL(file));
      }
    };

    input.click();
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);

    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  };


  // 🧑‍⚕️ Diagnose Human Disease
  const diagnoseHuman = async (e) => {
    e.preventDefault();

  if (!selectedImage) {
    warningAlert("Please upload or capture an image.");
    return;
    }

  const formData = new FormData();
  formData.append("image", selectedImage);

    try {
        setLoading(true);

      const response = await fetch("http://127.0.0.1:8002/diagnose/human", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.prediction) {
        setResult(data);

        successAlert("Diagnosis complete!");

        const token = localStorage.getItem("token");



        // Save into diagnosis history
        // 🔥 Save to history
// 🔥 Save to history (Correct format)
if (token) {
  await fetch(
    `http://127.0.0.1:8003/history?category=Human&prediction=${data.prediction}`,
    {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
      },
    }
  );
}


      } else {
        errorAlert(data.error);
      }
    } catch (err) {
      errorAlert("Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrapper">
      <div className="card human-card">
        <h1>👨‍⚕️ Human Disease Diagnosis</h1>
        <p>Upload or capture an eye image to diagnose human diseases.</p>

        <div className="btn-row">
          <button className="action-btn" onClick={captureImage}>
            📷 Capture Image
          </button>
        </div>

        {loading && (
          <div className="loader-overlay">
            <div className="spinner"></div>
            <p>Analyzing Image…</p>
          </div>
        )}

        <form onSubmit={diagnoseHuman} className="form-box">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
          {previewUrl && (
            <div className="img-preview-card">
                <img src={previewUrl} alt="Preview" className="preview-img" />
            </div>
          )}

            <button 
              type="submit" 
              className="action-btn diagnose-btn"
              disabled={loading}
            >
              {loading ? "Processing..." : "Diagnose"}
            </button>

        </form>

        {result && (
          <div className="result-box">
            <h3>🩺 Predicted Disease: {result.prediction}</h3>
            <p>
              <strong>Cause:</strong> {result.cause}
            </p>
            <p>
              <strong>First Aid:</strong> {result.first_aid}
            </p>
            <p>
              <strong>Precaution:</strong> {result.precaution}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
