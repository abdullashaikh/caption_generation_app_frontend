import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import loadingImg from "./assets/side_image_pn.png";

function App() {
  const [image, setImage] = useState(null);
  const [captions, setCaptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [platform, setPlatform] = useState("instagram");
  const [tone, setTone] = useState("aesthetic");
  const [language, setLanguage] = useState("en");

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
    setCaptions([]);
  };

  const handleUpload = async () => {
    if (!image) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);
    formData.append("platform", platform);
    formData.append("tone", tone);
    formData.append("language", language);

    try {
      const response = await axios.post("http://localhost:8000/api/caption", formData);
      setCaptions(response.data.captions);
    } catch (error) {
      console.error("Error generating captions:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="main-title">🎉 AI Social Media Caption Generator</h1>

      <div className="content">
        {/* Left Side */}
        <div className="left-panel">
          <div className="upload-section">
            <input type="file" onChange={handleImageChange} accept="image/*" className="file-input" />
            {image && (
              <img
                src={URL.createObjectURL(image)}
                alt="Preview"
                className="image-preview"
              />
            )}
            <select className="dropdown" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
              <option value="Arabic">Arabic</option>
              <option value="Chinese">Chinese</option>
              <option value="auto">Auto Detect</option>
            </select>

            <select className="dropdown" value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option value="instagram">Instagram</option>
              <option value="linkedin">LinkedIn</option>
              <option value="facebook">Facebook</option>
              <option value="x">X (Twitter)</option>
              <option value="pinterest">Pinterest</option>
              <option value="whatsapp">WhatsApp Status</option>
              <option value="generic">Generic</option>
            </select>

            <select className="dropdown" value={tone} onChange={(e) => setTone(e.target.value)}>
              <option value="aesthetic">Aesthetic</option>
              <option value="funny">Funny</option>
              <option value="professional">Professional</option>
              <option value="love">Love/Relationship</option>
              <option value="inspirational">Inspirational</option>
              <option value="bold">Bold/Confident</option>
              <option value="humble">Humble/Gratitude</option>
            </select>

            <button className="generate-btn" onClick={handleUpload} disabled={!image || loading}>
              {loading ? "Generating..." : "Generate Captions"}
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="right-panel">
            {/* Display the illustration whenever there's no captions or loading state */}
            {console.log(captions.length, loading)}
            
            {!captions.length && !loading && (
                <div className="illustration-container">
                  <img src={loadingImg} alt="Cool design" className="illustration-image" />
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div className="loading-section">
                  <div className="loader"></div>
                  <p>Generating awesome captions…</p>
                </div>
              )}

          {!loading && captions.length > 0 && (
            <div className="captions-section">
              <h2>✨ Suggested Captions</h2>
              <ul className="captions-list">
                {captions.map((cap, index) => (
                  <li key={index} className="caption-item">
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
