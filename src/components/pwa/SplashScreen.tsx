import { useState } from 'react';

interface SplashScreenProps {
  onStart: () => void;
}

const SplashScreen = ({ onStart }: SplashScreenProps) => {
  const [isHiding, setIsHiding] = useState(false);

  const handleStart = () => {
    setIsHiding(true);
    // Animation de sortie avant d'appeler onStart
    setTimeout(() => {
      onStart();
    }, 300);
  };

  return (
    <div className={`pwa-splash-screen ${isHiding ? 'pwa-splash-hiding' : ''}`}>
      <div className="pwa-splash-content">
        <div className="pwa-splash-image-wrapper">
          <img 
            src="/Assets/slapsh.png" 
            alt="Application Citoyenne" 
            className="pwa-splash-image"
          />
        </div>
        <div className="pwa-splash-text">
          <h1 className="pwa-splash-title">TOLONGUI</h1>
          <p className="pwa-splash-subtitle">Rejoignez le mouvement, faites partie du changement</p>
        </div>
        <button 
          className="pwa-splash-button"
          onClick={handleStart}
        >
          <span>Commencer</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;

