import React, { useState } from 'react';
import { askQuestion } from '../services/api';

const QASystem = ({ onAnswerReceived, detectedLanguage, inputText }) => {
  const [question, setQuestion] = useState('');
  const [context, setContext] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await askQuestion(question, context || inputText);
      onAnswerReceived(result);
      
      // Add to history
      setHistory(prev => [{
        question,
        answer: result.answer,
        timestamp: new Date().toLocaleTimeString()
      }, ...prev.slice(0, 4)]);
      
      setQuestion('');
    } catch (err) {
      setError('Failed to get answer. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (quickQuestion) => {
    setQuestion(quickQuestion);
  };

  const useDetectedText = () => {
    setContext(inputText);
  };

  return (
    <div className="qa-system">
      <form onSubmit={handleSubmit} className="qa-form">
        <div className="form-group">
          <label htmlFor="question-input">Ask a question:</label>
          <input
            id="question-input"
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Enter your question here..."
            disabled={isLoading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="context-input">
            Context (optional):
            {inputText && (
              <button 
                type="button" 
                onClick={useDetectedText}
                className="use-context-btn"
              >
                Use detected text
              </button>
            )}
          </label>
          <textarea
            id="context-input"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Provide context for your question..."
            rows="4"
            disabled={isLoading}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button 
            type="submit" 
            disabled={isLoading || !question.trim()}
            className="ask-btn"
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Processing...
              </>
            ) : 'Ask Question'}
          </button>
        </div>
      </form>

      <div className="quick-questions">
        <h4>Quick Questions:</h4>
        <div className="quick-question-buttons">
          <button 
            onClick={() => handleQuickQuestion("What is the main topic?")}
            className="quick-question-btn"
          >
            What is the main topic?
          </button>
          <button 
            onClick={() => handleQuickQuestion("Translate to English")}
            className="quick-question-btn"
          >
            Translate to English
          </button>
          <button 
            onClick={() => handleQuickQuestion("Summarize the content")}
            className="quick-question-btn"
          >
            Summarize
          </button>
          <button 
            onClick={() => handleQuickQuestion("What language is this?")}
            className="quick-question-btn"
          >
            Identify Language
          </button>
        </div>
      </div>

      {history.length > 0 && (
        <div className="qa-history">
          <h4>Recent Questions:</h4>
          {history.map((item, index) => (
            <div key={index} className="history-item">
              <div className="history-question">
                <strong>Q:</strong> {item.question}
              </div>
              <div className="history-answer">
                <strong>A:</strong> {item.answer}
              </div>
              <div className="history-time">{item.timestamp}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QASystem;