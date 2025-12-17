import React, { useState } from 'react';
import Header from './Components/Header';
import LanguageDetector from './Components/LanguageDetector';
import QASystem from './Components/QASystem';
import ResultDisplay from './Components/ResultDisplay';
import LanguageInfo from './components/LanguageInfo';
import './styles/app.css';

function App() {
  const [detectedLanguage, setDetectedLanguage] = useState(null);
  const [detectionConfidence, setDetectionConfidence] = useState(null);
  const [qaAnswer, setQaAnswer] = useState(null);
  const [activeTab, setActiveTab] = useState('detection');
  const [inputText, setInputText] = useState('');

  const handleLanguageDetected = (language, confidence, text) => {
    setDetectedLanguage(language);
    setDetectionConfidence(confidence);
    setInputText(text);
  };

  const handleAnswerReceived = (answer) => {
    setQaAnswer(answer);
  };

  return (
    <div className="app">
      <Header />
      
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'detection' ? 'active' : ''}`}
          onClick={() => setActiveTab('detection')}
        >
          Language Detection
        </button>
        <button 
          className={`tab ${activeTab === 'qa' ? 'active' : ''}`}
          onClick={() => setActiveTab('qa')}
        >
          Q&A System
        </button>
        <button 
          className={`tab ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          Language Information
        </button>
      </div>

      <div className="main-content">
        <div className="input-section">
          {activeTab === 'detection' && (
            <LanguageDetector onLanguageDetected={handleLanguageDetected} />
          )}
          {activeTab === 'qa' && (
            <QASystem 
              onAnswerReceived={handleAnswerReceived}
              detectedLanguage={detectedLanguage}
              inputText={inputText}
            />
          )}
        </div>

        <div className="results-section">
          {activeTab === 'detection' && (
            <ResultDisplay 
              language={detectedLanguage}
              confidence={detectionConfidence}
              text={inputText}
            />
          )}
          {activeTab === 'qa' && (
            <div className="qa-results">
              <h3>Q&A Results</h3>
              {qaAnswer && (
                <div className="answer-card">
                  <p><strong>Answer:</strong> {qaAnswer.answer}</p>
                  <p><strong>Confidence:</strong> {(qaAnswer.confidence * 100).toFixed(2)}%</p>
                  {qaAnswer.source && (
                    <p><strong>Source:</strong> {qaAnswer.source}</p>
                  )}
                </div>
              )}
            </div>
          )}
          {activeTab === 'info' && detectedLanguage && (
            <LanguageInfo languageCode={detectedLanguage.code} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;