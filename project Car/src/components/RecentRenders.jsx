import React from 'react';
import './RecentRenders.css';

export default function RecentRenders({ onImageClick, onOpenForge, renders = [] }) {

  return (
    <section className="renders-section">
      <div className="container">
        <div className="renders-header">
          <div className="renders-title-group">
            <span className="renders-subtitle font-mono">// REFERENCE LIBRARY</span>
            <h2 className="renders-title font-display">RECENT RENDERS</h2>
          </div>
          <button className="btn-open-forge font-display" onClick={onOpenForge}>
            OPEN FORGE &rarr;
          </button>
        </div>
        
        <div className="renders-grid">
          {renders.map((render) => (
            <div 
              key={render.id} 
              className="render-card" 
              onClick={() => onImageClick(render)}
            >
              <div className="render-image-container">
                <img 
                  src={render.img} 
                  alt={render.title} 
                  className="render-img" 
                />
                <div className="render-overlay">
                  <div className="render-hover-content">
                    <span className="render-hover-specs font-mono">{render.specs}</span>
                  </div>
                </div>
                <div className="render-number font-mono">{render.number}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
