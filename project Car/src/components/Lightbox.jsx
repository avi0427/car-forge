import React from 'react';
import { X, Download, Share2, CornerDownRight } from 'lucide-react';
import './Lightbox.css';

export default function Lightbox({ render, onClose }) {
  if (!render) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close font-display" onClick={onClose}>
        <X size={20} /> CLOSE
      </button>
      
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-media">
          <img src={render.img} alt={render.title} className="lightbox-img" />
        </div>
        
        <div className="lightbox-details font-mono">
          <div className="details-header">
            <span className="details-number text-accent">{render.number}</span>
            <h3 className="details-title font-display">{render.title}</h3>
          </div>
          
          <div className="details-specs">
            <div className="specs-section-title">// PARAMETER SETS</div>
            <div className="specs-list">
              {render.specs.split(' // ').map((spec, index) => (
                <div key={index} className="spec-row">
                  <CornerDownRight size={12} className="text-accent" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="details-actions">
            <a 
              href={render.img} 
              download={`${render.title.toLowerCase().replace(/\s+/g, '_')}_render.png`}
              className="btn-primary details-btn"
            >
              <Download size={14} /> DOWNLOAD RENDER
            </a>
            <button 
              className="btn-secondary details-btn"
              onClick={() => {
                navigator.clipboard.writeText(render.specs);
                alert('Specification copied to clipboard!');
              }}
            >
              <Share2 size={14} /> COPY CONFIG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
