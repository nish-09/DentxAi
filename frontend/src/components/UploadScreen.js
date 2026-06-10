import React, { useState, useRef } from 'react';
import { UploadCloud, FileImage, ShieldCheck } from 'lucide-react';

function UploadScreen({ onAnalyze, isLoading }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const submitAnalysis = () => {
    if (file) {
      onAnalyze(file);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '64px auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '16px', color: 'var(--color-on-background)' }}>
        AI Dental Diagnostic Assistant
      </h1>
      <p style={{ fontSize: '18px', color: 'var(--color-on-surface-variant)', marginBottom: '48px' }}>
        Upload a dental X-ray or tooth image for instant, AI-powered analysis and clinical insights.
      </p>

      {!file ? (
        <div 
          className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
        >
          <UploadCloud size={64} className="upload-icon" />
          <h3 style={{ fontSize: '20px', fontWeight: '600' }}>Drag & Drop Image Here</h3>
          <p style={{ color: 'var(--color-on-surface-variant)' }}>Supports PNG, JPG, JPEG X-Rays & intraoral photos</p>
          <button className="btn btn-secondary" style={{ marginTop: '16px' }} onClick={(e) => {e.stopPropagation(); inputRef.current.click();}}>
            Browse Files
          </button>
          <input 
            type="file" 
            ref={inputRef} 
            onChange={handleChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
        </div>
      ) : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxHeight: '400px', overflow: 'hidden', borderRadius: 'var(--radius-base)', backgroundColor: '#000' }}>
            <img src={preview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain', maxHeight: '400px' }} />
          </div>
          <div style={{ display: 'flex', gap: '16px', width: '100%', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => { setFile(null); setPreview(null); }} disabled={isLoading}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={submitAnalysis} disabled={isLoading}>
              {isLoading ? 'Analyzing...' : 'Analyze Dental Image'}
            </button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '64px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-on-surface-variant)' }}>
          <ShieldCheck size={20} color="var(--color-primary)" />
          <span>Secure & Private Analysis</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-on-surface-variant)' }}>
          <FileImage size={20} color="var(--color-primary)" />
          <span>High-Resolution Support</span>
        </div>
      </div>
    </div>
  );
}

export default UploadScreen;
