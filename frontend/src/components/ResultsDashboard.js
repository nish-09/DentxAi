import React, { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle, Info, ChevronLeft } from 'lucide-react';

function ResultsDashboard({ result, originalImage, onReset }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  const { detections, intelligence } = result;

  useEffect(() => {
    if (imageLoaded && imgRef.current && canvasRef.current) {
      const img = imgRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      // Set canvas dimensions to match the image native dimensions for accurate drawing
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      // Draw bounding boxes
      detections.forEach(det => {
        const [x1, y1, x2, y2] = det.xyxy;
        const width = x2 - x1;
        const height = y2 - y1;

        ctx.lineWidth = 4;
        
        let color = '#00ff00'; // Default low severity (Tooth)
        const nameLower = (det.class_name || "").toLowerCase();
        
        if (nameLower.includes('caries')) color = '#ffa500';
        if (nameLower.includes('cavity') || nameLower.includes('crack')) color = '#ff0000';
        if (nameLower === 'tooth') {
           color = 'rgba(255, 255, 255, 0.4)';
           ctx.lineWidth = 2;
        }

        ctx.strokeStyle = color;
        ctx.strokeRect(x1, y1, width, height);

        if (nameLower !== 'tooth') {
            ctx.fillStyle = color;
            ctx.font = '24px Inter';
            // Simple text shadow for readability
            ctx.shadowColor="black";
            ctx.shadowBlur=4;
            const text = `${det.class_name} ${(det.confidence * 100).toFixed(1)}%`;
            ctx.fillText(text, x1, y1 > 30 ? y1 - 10 : y1 + 30);
            ctx.shadowBlur=0;
        }
      });
    }
  }, [imageLoaded, detections]);

  const severityColor = 
    intelligence.severity === 'High' ? 'var(--color-severity-high)' :
    intelligence.severity === 'Medium' ? 'var(--color-severity-medium)' : 'var(--color-severity-low)';
    
  const SeverityIcon = 
    intelligence.severity === 'High' ? AlertTriangle :
    intelligence.severity === 'Medium' ? Info : CheckCircle;

  return (
    <div style={{ paddingBottom: '64px' }}>
      <button className="btn btn-secondary" onClick={onReset} style={{ marginBottom: '24px' }}>
        <ChevronLeft size={16} /> New Analysis
      </button>

      <div className="grid-layout">
        {/* Left Column - Visuals */}
        <div style={{ gridColumn: 'span 7', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="card">
            <div className="card-header">
              AI Detection Overlay
            </div>
            <div style={{ position: 'relative', width: '100%', borderRadius: 'var(--radius-base)', overflow: 'hidden', backgroundColor: '#000' }}>
              <img 
                ref={imgRef} 
                src={originalImage} 
                alt="Original Scan" 
                style={{ width: '100%', display: 'block' }} 
                onLoad={() => setImageLoaded(true)}
              />
              <canvas 
                ref={canvasRef} 
                style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  width: '100%', 
                  height: '100%', 
                  pointerEvents: 'none' 
                }} 
              />
            </div>
          </div>

        </div>

        {/* Right Column - Intelligence */}
        <div style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="card" style={{ borderTop: `4px solid ${severityColor}` }}>
            <div className="card-header">
              Diagnosis Summary
              <div className={`pill pill-${intelligence.severity.toLowerCase()}`}>
                <SeverityIcon size={14} style={{ marginRight: '4px' }} />
                {intelligence.severity} Severity
              </div>
            </div>
            <p className="text-body" style={{ fontWeight: '600', color: 'var(--color-on-background)' }}>
              {intelligence.diagnosis}
            </p>
          </div>

          <div className="card">
            <div className="card-header" style={{ color: 'var(--color-primary)' }}>
              <Activity size={20} style={{ marginRight: '8px' }} />
              Clinical Explanation
            </div>
            <p className="text-body">
              {intelligence.explanation}
            </p>
          </div>

          <div className="card">
            <div className="card-header">
              Medical Advice
            </div>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {intelligence.advice.map((item, idx) => (
                <li key={idx} className="text-body">{item}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ResultsDashboard;
