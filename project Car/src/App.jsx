import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import RecentRenders from './components/RecentRenders';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import ForgeModal from './components/ForgeModal';
import './App.css';

const INITIAL_RENDERS = [
  {
    id: '001',
    title: 'Sample 0',
    specs: 'Porsche Taycan // Metallic Black // Mountain Pass // Dusk',
    img: '/assets/sample_0.png',
    number: '◆001',
  },
  {
    id: '002',
    title: 'Sample 1',
    specs: 'Chevrolet Camaro // White Ice // Tech Garage // Cyberlight',
    img: '/assets/camaro_showroom.png',
    number: '◆002',
  },
  {
    id: '003',
    title: 'Sample 2',
    specs: 'Cyberpunk Hypercar // Neon Hue // Tokyo Rain // Neon Glow',
    img: '/assets/sample_2.png',
    number: '◆003',
  },
  {
    id: '004',
    title: 'Sample 3',
    specs: 'Ford Mustang Shelby // Carbon Grey // Roof Deck // Overcast',
    img: '/assets/mustang_roof.png',
    number: '◆004',
  },
];

function App() {
  const [rendersList, setRendersList] = useState(INITIAL_RENDERS);
  const [activeRender, setActiveRender] = useState(null);
  const [isForgeOpen, setIsForgeOpen] = useState(false);

  const handleOpenForge = () => {
    setIsForgeOpen(true);
  };

  const handleCloseForge = () => {
    setIsForgeOpen(false);
  };

  const handleAddRender = (newRender) => {
    // Add new render at the front of the list
    setRendersList((prev) => [newRender, ...prev]);
  };

  const handleOpenLogin = () => {
    alert('Login capability is simulated. In a production environment, this triggers SSO.');
  };

  const handleOpenSignUp = () => {
    alert('Sign Up system is simulated. Account creation is currently locked.');
  };

  return (
    <div className="app-shell">
      <Header onOpenLogin={handleOpenLogin} onOpenSignUp={handleOpenSignUp} />
      
      <main>
        <Hero 
          onInitializeForge={handleOpenForge} 
          onOpenLogin={handleOpenLogin} 
        />
        
        <Features />
        
        {/* Dynamic Recent Renders Section */}
        <RecentRenders 
          onImageClick={(render) => setActiveRender(render)} 
          onOpenForge={handleOpenForge}
          renders={rendersList}
        />
      </main>

      <Footer />

      {/* Interactive Lightbox Viewer */}
      {activeRender && (
        <Lightbox 
          render={activeRender} 
          onClose={() => setActiveRender(null)} 
        />
      )}

      {/* Live Configuration Lab Simulator */}
      {isForgeOpen && (
        <ForgeModal 
          onClose={handleCloseForge} 
          onAddRender={handleAddRender} 
        />
      )}
    </div>
  );
}

export default App;
