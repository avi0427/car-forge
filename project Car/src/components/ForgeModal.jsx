import React, { useState, useEffect, useRef } from 'react';
import { X, Sliders, Play, RotateCcw, Download, Terminal, CheckCircle2, ChevronRight, CornerDownRight } from 'lucide-react';
import './ForgeModal.css';

const BRANDS = ['Porsche', 'Chevrolet', 'Ford', 'Tesla', 'Lamborghini'];
const BODIES = ['Coupe', 'SUV', 'Sedan', 'Hypercar', 'Truck'];
const PAINTS = [
  { name: 'Matte Black', hex: '#111111' },
  { name: 'Candy Red', hex: '#d32f2f' },
  { name: 'Liquid Silver', hex: '#b0bec5' },
  { name: 'Sunset Orange', hex: '#ff6f00' },
  { name: 'Acid Green', hex: '#76ff03' }
];
const SCENERIES = ['Cyberpunk City', 'Mountain Pass', 'Tech Garage', 'Desert Dunes', 'Tokyo Rain'];

export default function ForgeModal({ onClose, onAddRender }) {
  const [step, setStep] = useState(1); // 1: Config, 2: Terminal, 3: Success
  const [brand, setBrand] = useState(BRANDS[0]);
  const [body, setBody] = useState(BODIES[0]);
  const [paint, setPaint] = useState(PAINTS[0]);
  const [scenery, setScenery] = useState(SCENERIES[0]);
  
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const logContainerRef = useRef(null);

  // Map choices to one of our generated high-quality images
  const getRenderedImage = () => {
    if (brand === 'Chevrolet' || body === 'Sedan') {
      return {
        url: '/assets/camaro_showroom.png',
        title: 'Chevrolet Camaro SS',
        specs: `Chevrolet // White Ice // ${scenery} // Cyberlight`
      };
    }
    if (scenery === 'Cyberpunk City' || scenery === 'Tokyo Rain' || paint.name === 'Acid Green') {
      return {
        url: '/assets/sample_2.png',
        title: 'Cyberpunk Hypercar',
        specs: `Cyberpunk Spec // Neon Hue // ${scenery} // Raytraced`
      };
    }
    if (brand === 'Ford' || body === 'Truck') {
      return {
        url: '/assets/mustang_roof.png',
        title: 'Ford Mustang Shelby',
        specs: `Ford Shelby // Carbon Grey // ${scenery} // Dusk`
      };
    }
    if (paint.name === 'Liquid Silver' || body === 'Hypercar') {
      return {
        url: '/assets/render_hypercar_silver.png',
        title: 'Silver Hypercar Concept',
        specs: `Hypercar // Liquid Silver // ${scenery} // Overcast`
      };
    }
    // Default fallback
    return {
      url: '/assets/sample_0.png',
      title: 'Porsche Taycan S',
      specs: `Porsche Taycan // Matte Black // ${scenery} // Twilight`
    };
  };

  const finalOutput = getRenderedImage();

  // Run terminal rendering simulation
  const handleStartRender = () => {
    setStep(2);
    setTerminalLogs([]);
    setProgress(0);

    const logs = [
      '// INITIATING QUANTUM RENDERING CORE...',
      '// LINKING NEURAL SYNC MODULE...',
      '// DISPATCHING PARAMETERS TO GEMINI NANO BANANA ENGINE...',
      `// RESOLVED VEHICLE COMPONENT: [${brand.toUpperCase()} - ${body.toUpperCase()}]`,
      `// MATERIAL SHADER SETUP: [PAINT_FINISH = ${paint.name.toUpperCase()}]`,
      `// ENVIRO MAP COMPILED: [LOCATION = ${scenery.toUpperCase()}]`,
      '// INJECTING RASTERIZATION PIPELINES...',
      '// EXECUTING GLOBAL ILLUMINATION MONTE CARLO INTEGRATION...',
      '// DENOISING ACTIVE NEURAL RENDER FIELD...',
      '// POST-PROCESSING CHROMATIC ABERRATION & BLOOM MATRICES...',
      '// WRITING FINAL HDR ENCODE CHANNEL...',
      '// COMPLETED. IMAGE RENDER COMPILING OK.'
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setTerminalLogs(prev => [...prev, logs[currentLogIndex]]);
        setProgress(Math.round(((currentLogIndex + 1) / logs.length) * 100));
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setStep(3);
        }, 800);
      }
    }, 450);
  };

  // Scroll to bottom of logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  const handleSaveToArchive = () => {
    onAddRender({
      id: Math.random().toString(36).substr(2, 9),
      title: finalOutput.title,
      specs: `${brand} // ${paint.name} // ${scenery} // Custom Render`,
      img: finalOutput.url,
      number: `◆00${Math.floor(Math.random() * 900) + 100}`,
    });
    alert('Design added to local reference library archive!');
    onClose();
  };

  return (
    <div className="forge-overlay" onClick={onClose}>
      <div className="forge-modal" onClick={(e) => e.stopPropagation()}>
        <div className="forge-header">
          <div className="forge-title font-display">
            <span className="text-accent">/</span>CAR_FORGE_LABS
          </div>
          <button className="forge-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* STEP 1: CONFIGURE */}
        {step === 1 && (
          <div className="forge-body step-config">
            <div className="config-grid">
              <div className="config-controls">
                <h2 className="config-section-title font-display">// DEFINE PARAMETERS</h2>
                
                {/* Brand */}
                <div className="control-group">
                  <label className="font-mono">01_VEHICLE_BRAND</label>
                  <div className="options-flex">
                    {BRANDS.map(b => (
                      <button 
                        key={b} 
                        className={`opt-btn font-mono ${brand === b ? 'active' : ''}`}
                        onClick={() => setBrand(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="control-group">
                  <label className="font-mono">02_BODY_STYLE</label>
                  <div className="options-flex">
                    {BODIES.map(b => (
                      <button 
                        key={b} 
                        className={`opt-btn font-mono ${body === b ? 'active' : ''}`}
                        onClick={() => setBody(b)}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Paint Color */}
                <div className="control-group">
                  <label className="font-mono">03_PAINT_FINISH</label>
                  <div className="options-flex colors">
                    {PAINTS.map(p => (
                      <button 
                        key={p.name} 
                        className={`opt-btn font-mono color-opt ${paint.name === p.name ? 'active' : ''}`}
                        onClick={() => setPaint(p)}
                      >
                        <span className="color-dot" style={{ backgroundColor: p.hex }}></span>
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scenery */}
                <div className="control-group">
                  <label className="font-mono">04_ENVIRONMENT_SCENERY</label>
                  <div className="options-flex">
                    {SCENERIES.map(s => (
                      <button 
                        key={s} 
                        className={`opt-btn font-mono ${scenery === s ? 'active' : ''}`}
                        onClick={() => setScenery(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Real-time Config Overview */}
              <div className="config-preview font-mono">
                <div className="preview-header font-display">DYNAMIC SPECIFICATION</div>
                <div className="preview-lines">
                  <div className="preview-line">
                    <span className="label">BRAND:</span>
                    <span className="value text-accent">{brand.toUpperCase()}</span>
                  </div>
                  <div className="preview-line">
                    <span className="label">BODY:</span>
                    <span className="value">{body.toUpperCase()}</span>
                  </div>
                  <div className="preview-line">
                    <span className="label">PAINT:</span>
                    <span className="value" style={{ color: paint.hex }}>{paint.name.toUpperCase()}</span>
                  </div>
                  <div className="preview-line">
                    <span className="label">ENVIRONMENT:</span>
                    <span className="value">{scenery.toUpperCase()}</span>
                  </div>
                </div>
                
                <button className="btn-primary start-render-btn" onClick={handleStartRender}>
                  <Play size={14} /> DISPATCH RENDER COMMAND
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: RENDER TERMINAL */}
        {step === 2 && (
          <div className="forge-body step-terminal font-mono">
            <div className="terminal-header">
              <div className="terminal-title">
                <Terminal size={14} className="text-accent" /> RENDER_MONITOR.LOG
              </div>
              <div className="terminal-status pulse">PROCESSING...</div>
            </div>
            
            <div className="terminal-logs" ref={logContainerRef}>
              {terminalLogs.map((log, index) => (
                <div key={index} className="log-line">
                  <ChevronRight size={10} className="text-accent" />
                  <span>{log}</span>
                </div>
              ))}
            </div>

            <div className="terminal-progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              <span className="progress-text">{progress}%</span>
            </div>
          </div>
        )}

        {/* STEP 3: SHOWCASE */}
        {step === 3 && (
          <div className="forge-body step-showcase">
            <div className="showcase-layout">
              <div className="showcase-media">
                <img src={finalOutput.url} alt="Custom Render Result" className="showcase-img" />
                <div className="showcase-number font-mono">◆ SUCCESS</div>
              </div>

              <div className="showcase-details font-mono">
                <div className="showcase-title-group">
                  <div className="success-badge font-display">
                    <CheckCircle2 size={12} /> RENDER_SUCCESSFUL
                  </div>
                  <h3 className="showcase-title font-display">{finalOutput.title}</h3>
                </div>

                <div className="showcase-specs">
                  <div className="specs-section-title">// COMPILED PARAMETERS</div>
                  <div className="specs-list">
                    <div className="spec-row">
                      <CornerDownRight size={12} className="text-accent" />
                      <span>{brand} Spec Chassis</span>
                    </div>
                    <div className="spec-row">
                      <CornerDownRight size={12} className="text-accent" />
                      <span>{body} Aerodynamics package</span>
                    </div>
                    <div className="spec-row">
                      <CornerDownRight size={12} className="text-accent" />
                      <span>Liquid {paint.name} Refraction Coat</span>
                    </div>
                    <div className="spec-row">
                      <CornerDownRight size={12} className="text-accent" />
                      <span>High dynamic range: {scenery}</span>
                    </div>
                  </div>
                </div>

                <div className="showcase-actions">
                  <button className="btn-primary details-btn" onClick={handleSaveToArchive}>
                    ADD TO ARCHIVE
                  </button>
                  <button className="btn-secondary details-btn" onClick={() => setStep(1)}>
                    <RotateCcw size={14} /> RE-CONFIGURE DESIGN
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
