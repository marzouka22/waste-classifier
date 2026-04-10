import React from 'react';

const classLabels = {
  cardboard: 'Carton',
  glass:     'Verre',
  metal:     'Métal',
  paper:     'Papier',
  plastic:   'Plastique',
  trash:     'Autre'
};

function Result({ result }) {
  if (!result) return null;

  const isLight = result.poubelle.color === '#F1C40F';

  return (
    <div className="result-card">
      <h2 className="result-title">Résultat de l'analyse</h2>

      <div className="result-main">
        <div className="result-emoji">{result.poubelle.emoji}</div>
        <div className="result-class">{classLabels[result.class] || result.class}</div>

        <div
          className="result-poubelle"
          style={{
            background: result.poubelle.color,
            color: isLight ? '#1a1a1a' : '#fff'
          }}
        >
          {result.poubelle.label}
        </div>

        <p className="result-tip">💡 {result.poubelle.tip}</p>
      </div>

      {/* Barre de confiance */}
      <div className="confidence-section">
        <div className="confidence-label">
          <span>Confiance</span>
          <span className="confidence-value">{result.confidence}%</span>
        </div>
        <div className="confidence-bar">
          <div
            className="confidence-fill"
            style={{ width: `${result.confidence}%` }}
          />
        </div>
      </div>

      {/* Top 3 */}
      {result.top3 && (
        <div className="top3-section">
          <p className="top3-title">Autres possibilités</p>
          {result.top3.slice(1).map((item, i) => (
            <div key={i} className="top3-item">
              <span>{classLabels[item.class] || item.class}</span>
              <span className="top3-conf">{item.confidence}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Result;
