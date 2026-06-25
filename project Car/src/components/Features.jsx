import React from 'react';
import { Sliders, Zap, Database } from 'lucide-react';
import './Features.css';

export default function Features() {
  const items = [
    {
      num: '01',
      icon: <Sliders size={18} className="feature-icon" />,
      title: 'CONFIGURE',
      desc: 'Select body type, brand, era, paint, scenery and rendering style from 30+ option groups.',
    },
    {
      num: '02',
      icon: <Zap size={18} className="feature-icon" />,
      title: 'RENDER',
      desc: 'A finely-tuned prompt is dispatched to Gemini Nano Banana for a photorealistic result.',
    },
    {
      num: '03',
      icon: <Database size={18} className="feature-icon" />,
      title: 'ARCHIVE',
      desc: 'Save designs to your personal gallery. Re-download anytime, or remix the spec.',
    },
  ];

  return (
    <section className="features-section">
      <div className="features-container">
        {items.map((item, idx) => (
          <div key={idx} className="feature-col">
            <div className="feature-header-row">
              <div className="feature-title-group">
                {item.icon}
                <h3 className="feature-title font-display">{item.title}</h3>
              </div>
              <span className="feature-number font-mono">{item.num}</span>
            </div>
            <p className="feature-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
