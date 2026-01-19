import React, { useState } from 'react'; // Add 'React' here
import axios from 'axios';
import './App.css';

function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploadedImage, setUploadedImage] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('image', file);

    try {
      // Connecting to your Assignment 2 backend [cite: 6, 20]
      const { data } = await axios.post('http://localhost:5001/upload', formData);
      setUploadedImage(data.imageUrl); 
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div className="upload-container">
      <h2>Image Upload Portal</h2>
      <p>Select an image to preview and upload to the server.</p>
      
      <div className="file-input-wrapper">
        <input type="file" accept="image/*" onChange={handleFileChange} />
      </div>
      
      {preview && (
        <div className="preview-section">
          <h3>Selection Preview</h3>
          <img src={preview} className="preview-image" alt="Local Preview" />
          <button className="upload-btn" onClick={handleUpload}>
            Upload to Server
          </button>
        </div>
      )}

      {uploadedImage && (
        <div className="preview-section" style={{marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px'}}>
          <h3 style={{color: '#10b981'}}>✔ Upload Successful</h3>
          <img src={uploadedImage} className="uploaded-image" alt="Server Response" />
          <p style={{fontSize: '0.8rem', color: '#64748b'}}>Stored at: {uploadedImage}</p>
        </div>
      )}
    </div>
  );
}

export default App;