import React from 'react';
import { Car } from 'lucide-react';
import './Header.css';

export default function Header({ onOpenLogin, onOpenSignUp }) {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-section">
          <div className="logo-icon-wrapper">
            <Car className="logo-icon" size={20} />
          </div>
          <span className="logo-text font-display">
            CAR<span className="logo-divider">/</span>FORGE
          </span>
          <span className="logo-version font-mono">V1.0</span>
        </div>
        
        <div className="header-actions">
          <button className="nav-link font-display" onClick={onOpenLogin}>
            LOGIN
          </button>
          <button className="nav-btn-signup font-display" onClick={onOpenSignUp}>
            SIGN UP
          </button>
        </div>
      </div>
    </header>
  );
}
