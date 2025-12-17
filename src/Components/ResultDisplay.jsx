import React from 'react';
import { getLanguageInfo } from '../services/api';

const ResultDisplay = ({ language, confidence, text }) => {
  if (!language) {
    return (
      <div className="result-display empty">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No Detection Yet</h3>
          <p>Enter text in the left panel to detect its language</p>
        </div>
      </div>
    );
  }

  const languageInfo = getLanguageInfo(language.code);

  return (
    <div className="result-display">
      <div className="result-header">
        <h2>Detection Results</h2>
        <div className="confidence-badge" style={{
          backgroundColor: confidence > 0.9 ? '#10b981' : confidence > 0.7 ? '#f59e0b' : '#ef4444'
        }}>
          {Math.round(confidence * 100)}% Confidence
        </div>
      </div>

      <div className="result-card">
        <div className="language-display">
          <span className="language-flag">{languageInfo.flag}</span>
          <div className="language-details">
            <h3>{language.name}</h3>
            <p className="language-native">
              {languageInfo.nativeName}
            </p>
            <p className="language-code">
              Language Code: <strong>{language.code}</strong>
            </p>
          </div>
        </div>

        <div className="text-preview">
          <h4>Input Text:</h4>
          <div className="text-content">
            {text}
          </div>
          <div className="text-stats">
            <span>Characters: {text.length}</span>
            <span>Words: {text.split(/\s+/).filter(w => w).length}</span>
            <span>Lines: {text.split('\n').length}</span>
          </div>
        </div>

        <div className="language-info-grid">
          <div className="info-item">
            <span className="info-label">Script</span>
            <span className="info-value">{languageInfo.script}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Family</span>
            <span className="info-value">{languageInfo.family}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Speakers</span>
            <span className="info-value">{languageInfo.speakers}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Region</span>
            <span className="info-value">{languageInfo.region}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;