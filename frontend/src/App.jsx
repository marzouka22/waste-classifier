import React, { useState } from 'react';
import axios from 'axios';
import DropZone from './components/DropZone';
import Result from './components/Result';
import './App.css';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageSelected = (file) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const handlePredict = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
      const res = await axios.post(
        'https://real-sheep-bow.loca.lt/predict',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'ngrok-skip-browser-warning': 'true'   // ✅ header ngrok ajouté
          }
        }
      );
      setResult(res.data);
    } catch (err) {
      setError('❌ Erreur : vérifie que le backend Flask est lancé sur le port 5000.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="app">
      <div className="bg-blob blob1" />
      <div className="bg-blob blob2" />

      <div className="container">
        <header className="header">
          <div className="header-icon">♻️</div>
          <h1 className="header-title">Tri de Déchets <span>IA</span></h1>
          <p className="header-sub">
            Prends une photo d'un déchet — l'IA te dit dans quelle poubelle le mettre
          </p>
        </header>

        <div className="card">
          <DropZone onImageSelected={handleImageSelected} />

          {selectedFile && !loading && (
            <button className="btn-analyze" onClick={handlePredict}>
              🔍 Analyser le déchet
            </button>
          )}

          {loading && (
            <div className="loading">
              <div className="spinner" />
              <p>Analyse en cours...</p>
            </div>
          )}

          {error && <p className="error-msg">{error}</p>}

          <Result result={result} />

          {result && (
            <button className="btn-reset" onClick={handleReset}>
              🔄 Analyser un autre déchet
            </button>
          )}
        </div>

        <footer className="footer">
          <p>Projet Deep Learning — Classification de déchets avec MobileNetV2</p>
        </footer>
      </div>
    </div>
  );
}

export default App;