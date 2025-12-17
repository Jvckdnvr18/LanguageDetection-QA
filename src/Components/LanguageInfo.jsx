import React from 'react';
import { getLanguageInfo } from '../services/api';

const LanguageInfo = ({ languageCode }) => {
  const languageInfo = getLanguageInfo(languageCode);

  if (!languageCode) {
    return (
      <div className="language-info-empty">
        <div className="empty-state">
          <div className="empty-icon">🌍</div>
          <h3>No Language Selected</h3>
          <p>Detect a language first to see detailed information</p>
        </div>
      </div>
    );
  }

  return (
    <div className="language-info">
      <div className="language-info-header">
        <h2>Language Information</h2>
        <span className="language-badge" style={{ 
          backgroundColor: '#3b82f6',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          fontSize: '0.9rem',
          fontWeight: '600'
        }}>
          {languageInfo.code.toUpperCase()}
        </span>
      </div>

      <div className="language-info-card">
        <div className="language-hero">
          <span className="hero-flag" style={{ fontSize: '4rem' }}>
            {languageInfo.flag}
          </span>
          <div className="hero-text">
            <h1>{languageInfo.name}</h1>
            <p className="native-name">{languageInfo.nativeName}</p>
          </div>
        </div>

        <div className="info-section">
          <h3>Language Details</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Script System</span>
              <span className="info-value">{languageInfo.script}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Language Family</span>
              <span className="info-value">{languageInfo.family}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Total Speakers</span>
              <span className="info-value">{languageInfo.speakers}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Primary Regions</span>
              <span className="info-value">{languageInfo.region}</span>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h3>Interesting Facts</h3>
          <div className="facts-list">
            <div className="fact-item">
              <span className="fact-icon">📚</span>
              <div className="fact-content">
                <h4>Official Status</h4>
                <p>This language is recognized as an official language in multiple countries and international organizations.</p>
              </div>
            </div>
            <div className="fact-item">
              <span className="fact-icon">🌐</span>
              <div className="fact-content">
                <h4>Global Influence</h4>
                <p>Significant cultural and economic influence worldwide, with extensive literature and media content.</p>
              </div>
            </div>
            <div className="fact-item">
              <span className="fact-icon">💡</span>
              <div className="fact-content">
                <h4>Learning Difficulty</h4>
                <p>Considered moderately difficult for English speakers to learn, with unique grammatical structures.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h3>Common Phrases</h3>
          <div className="phrases-grid">
            <div className="phrase-card">
              <div className="phrase-english">Hello</div>
              <div className="phrase-translation">
                {languageCode === 'es' ? 'Hola' : 
                 languageCode === 'fr' ? 'Bonjour' : 
                 languageCode === 'de' ? 'Hallo' : 
                 languageCode === 'zh' ? '你好' : 
                 languageCode === 'ja' ? 'こんにちは' : 
                 'Hello'}
              </div>
            </div>
            <div className="phrase-card">
              <div className="phrase-english">Thank you</div>
              <div className="phrase-translation">
                {languageCode === 'es' ? 'Gracias' : 
                 languageCode === 'fr' ? 'Merci' : 
                 languageCode === 'de' ? 'Danke' : 
                 languageCode === 'zh' ? '谢谢' : 
                 languageCode === 'ja' ? 'ありがとう' : 
                 'Thank you'}
              </div>
            </div>
            <div className="phrase-card">
              <div className="phrase-english">Goodbye</div>
              <div className="phrase-translation">
                {languageCode === 'es' ? 'Adiós' : 
                 languageCode === 'fr' ? 'Au revoir' : 
                 languageCode === 'de' ? 'Auf Wiedersehen' : 
                 languageCode === 'zh' ? '再见' : 
                 languageCode === 'ja' ? 'さようなら' : 
                 'Goodbye'}
              </div>
            </div>
            <div className="phrase-card">
              <div className="phrase-english">How are you?</div>
              <div className="phrase-translation">
                {languageCode === 'es' ? '¿Cómo estás?' : 
                 languageCode === 'fr' ? 'Comment ça va?' : 
                 languageCode === 'de' ? 'Wie geht es dir?' : 
                 languageCode === 'zh' ? '你好吗？' : 
                 languageCode === 'ja' ? 'お元気ですか？' : 
                 'How are you?'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageInfo;