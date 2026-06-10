import React, { useState } from 'react';
import './index.css';
import UploadScreen from './components/UploadScreen';
import ResultsDashboard from './components/ResultsDashboard';
import { Stethoscope, Sun, Moon } from 'lucide-react';

function App() {
  const [theme, setTheme] = useState('light');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleAnalyze = async (file) => {
    setIsLoading(true);
    setOriginalImage(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (error) {
      console.error('Error analyzing image:', error);
      alert('Failed to analyze image. Ensure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setOriginalImage(null);
  };

  return (
    <div className="app-container">
      <nav className="navbar" style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className="brand">
          <Stethoscope size={28} />
          DentXAI
        </div>
        <button 
          onClick={toggleTheme} 
          style={{ position: 'absolute', right: '32px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px', borderRadius: '50%' }}
        >
          {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
        </button>
      </nav>

      <main className="main-content">
        {!analysisResult ? (
          <UploadScreen onAnalyze={handleAnalyze} isLoading={isLoading} />
        ) : (
          <ResultsDashboard 
            result={analysisResult} 
            originalImage={originalImage} 
            onReset={handleReset} 
          />
        )}
      </main>
    </div>
  );
}

export default App;