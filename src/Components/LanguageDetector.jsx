import React, { useState } from 'react';
import { detectLanguage, getSupportedLanguages } from '../services/api';

const LanguageDetector = ({ onLanguageDetected }) => {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [supportedLanguages] = useState(getSupportedLanguages());

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await detectLanguage(text);
      onLanguageDetected(
        result.language,
        result.confidence,
        text
      );
    } catch (err) {
      setError('Failed to detect language. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExample = (exampleText) => {
    setText(exampleText);
  };

  const handleClear = () => {
    setText('');
    setError(null);
  };

  return (
    <div className="language-detector">
      <form onSubmit={handleSubmit} className="detector-form">
        <div className="form-group">
          <label htmlFor="text-input">Enter text for language detection:</label>
          <textarea
            id="text-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste text here... (e.g., Bonjour, comment ça va?)"
            rows="6"
            disabled={isLoading}
          />
          <div className="char-count">
            Characters: {text.length} / 1000
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button 
            type="submit" 
            disabled={isLoading || !text.trim()}
            className="detect-btn"
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Detecting...
              </>
            ) : 'Detect Language'}
          </button>
          <button 
            type="button" 
            onClick={handleClear}
            className="clear-btn"
            disabled={isLoading}
          >
            Clear
          </button>
        </div>
      </form>

      <div className="examples-section">
        <h4>Try Examples:</h4>
        <div className="example-buttons">
          <button 
            onClick={() => handleExample("Hello, how are you doing today?")}
            className="example-btn"
          >
            English
          </button>
          <button 
            onClick={() => handleExample("Bonjour, comment allez-vous aujourd'hui?")}
            className="example-btn"
          >
            French
          </button>
          <button 
            onClick={() => handleExample("Hola, ¿cómo estás hoy?")}
            className="example-btn"
          >
            Spanish
          </button>
          <button 
            onClick={() => handleExample("今天天气很好，我们出去散步吧")}
            className="example-btn"
          >
            Chinese
          </button>
          <button 
            onClick={() => handleExample("今日はいい天気ですね、散歩に行きましょう")}
            className="example-btn"
          >
            Japanese
          </button>
        </div>
      </div>

      <div className="supported-languages">
        <h4>Supported Languages:</h4>
        <div className="language-tags">
          {supportedLanguages.map((lang) => (
            <span key={lang.code} className="language-tag">
              {lang.flag} {lang.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageDetector;