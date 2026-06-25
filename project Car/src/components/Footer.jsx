import React from 'react';
import { ShieldCheck } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-left font-mono">
          &copy; CAR/FORGE &mdash; BUILT WITH GEMINI
        </div>
        
        <div className="footer-right font-mono">
          <span className="footer-clearance">FOR AUTHORIZED USE ONLY</span>
          <span className="footer-divider">|</span>
          <span className="footer-emergent">
            <ShieldCheck size={12} className="footer-shield-icon" /> Made with Emergent
          </span>
        </div>
      </div>
    </footer>
  );
}
