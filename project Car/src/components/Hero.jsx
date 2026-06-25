import React from 'react';
import { Zap, Terminal, ShieldAlert } from 'lucide-react';
import './Hero.css';

export default function Hero({ onInitializeForge, onOpenLogin }) {
  return (
    <section className="hero-section">
      <div className="hero-bg-wrapper">
        <img 
          src="/assets/hero_bg.png" 
          alt="Porsche Taycan Performance Render" 
          className="hero-bg-image" 
        />
        <div className="hero-overlay-gradient"></div>
        <div className="grid-overlay"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-powered font-mono">
            <span className="powered-indicator">■</span> POWERED BY GEMINI NANO BANANA
          </div>
          
          <h1 className="hero-title font-display">
            DESIGN THE <br />
            <span className="text-accent">/IMPOSSIBLE</span> <br />
            <span className="text-muted-title">VEHICLE.</span>
          </h1>
          
          <p className="hero-description">
            A precision car & vehicle image foundry. Specify body, brand, era, paint, scenery — render cinematic stills in seconds. From hypercars to bulldozers.
          </p>
          
          <div className="hero-buttons">
            <button className="btn-primary btn-forge" onClick={onInitializeForge}>
              <Zap size={14} className="icon-pulse" /> INITIALIZE FORGE &rarr;
            </button>
            <button className="btn-secondary btn-login-hero" onClick={onOpenLogin}>
              <Terminal size={14} /> LOGIN
            </button>
          </div>
        </div>
        
        <div className="hero-telemetry font-mono">
          <div className="telemetry-item">
            <span className="telemetry-label">// STATUS:</span> 
            <span className="telemetry-value status-online">ONLINE</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-label">// MODEL:</span> 
            <span className="telemetry-value">GEMINI-3.1-FLASH-IMAGE</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-label">// LATENCY:</span> 
            <span className="telemetry-value">~12S AVG</span>
          </div>
        </div>
      </div>
    </section>
  );
}
