import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <h1>🌐 LinguaDetect AI</h1>
        <p>Advanced Language Detection & Q&A System</p>
      </div>
      <div className="stats">
        <div className="stat">
          <span className="stat-number">50+</span>
          <span className="stat-label">Languages</span>
        </div>
        <div className="stat">
          <span className="stat-number">99%</span>
          <span className="stat-label">Accuracy</span>
        </div>
        <div className="stat">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Availability</span>
        </div>
      </div>
    </header>
  );
};

export default Header;