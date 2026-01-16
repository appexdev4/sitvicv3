import { useState, useEffect } from 'react';
import { isAppInstalled } from '../utils/pwa';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const PWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Vérifier si l'app est déjà installée
    setIsInstalled(isAppInstalled());

    // Écouter l'événement beforeinstallprompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Stocker aussi dans window pour compatibilité Android
      (window as any).deferredPrompt = e;
      
      // Afficher le prompt après 3 secondes
      setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
    };

    // Vérifier si l'événement est déjà disponible (peut arriver avant le montage)
    if ((window as any).deferredPrompt) {
      setDeferredPrompt((window as any).deferredPrompt);
      setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
    }

    window.addEventListener('beforeinstallprompt', handler);

    // Écouter l'événement appinstalled
    const installedHandler = () => {
      setIsInstalled(true);
      setShowPrompt(false);
      setDeferredPrompt(null);
      (window as any).deferredPrompt = null;
      console.log('[PWA] Application installée avec succès');
    };

    window.addEventListener('appinstalled', installedHandler);

    // Vérifier périodiquement si l'app est installée
    const checkInterval = setInterval(() => {
      if (isAppInstalled()) {
        setIsInstalled(true);
        setShowPrompt(false);
      }
    }, 1000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
      clearInterval(checkInterval);
    };
  }, []);

  const handleInstall = async () => {
    // Utiliser l'événement depuis le state ou window (pour Android)
    const promptToUse = deferredPrompt || (window as any).deferredPrompt;
    
    if (!promptToUse) {
      // Si pas d'événement, afficher des instructions
      const userAgent = navigator.userAgent.toLowerCase();
      const isAndroid = /android/.test(userAgent);
      
      if (isAndroid) {
        alert('Pour installer l\'application sur Android:\n\n1. Ouvrez le menu du navigateur (⋮)\n2. Sélectionnez "Installer l\'application"\n3. Confirmez l\'installation');
      } else {
        alert('Pour installer l\'application:\n\n1. Cherchez l\'icône d\'installation (➕) dans la barre d\'adresse\n2. Cliquez dessus et suivez les instructions');
      }
      return;
    }

    try {
      await promptToUse.prompt();
      const { outcome } = await promptToUse.userChoice;

      if (outcome === 'accepted') {
        setShowPrompt(false);
        setDeferredPrompt(null);
        (window as any).deferredPrompt = null;
        console.log('[PWA] Installation acceptée');
      } else {
        console.log('[PWA] Installation refusée');
      }
    } catch (error) {
      console.error('[PWA] Erreur lors de l\'installation:', error);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    // Ne plus afficher pendant cette session
    sessionStorage.setItem('pwa-prompt-dismissed', 'true');
  };

  // Ne pas afficher si déjà installée, si l'utilisateur a déjà refusé, ou si pas de prompt
  if (isInstalled || !showPrompt || (!deferredPrompt && !(window as any).deferredPrompt) || sessionStorage.getItem('pwa-prompt-dismissed')) {
    return null;
  }

  return (
    <div className="pwa-install-prompt" style={{
      position: 'fixed',
      bottom: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'white',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
      zIndex: 10000,
      maxWidth: '400px',
      width: '90%',
      animation: 'slideUp 0.3s ease-out'
    }}>
      <style>{`
        @keyframes slideUp {
          from {
            transform: translateX(-50%) translateY(100px);
            opacity: 0;
          }
          to {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
          }
        }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          background: 'linear-gradient(135deg, #009543 0%, #007a35 100%)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '20px'
        }}>
          DSN
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#2C3E50', marginBottom: '4px' }}>
            Installer l'application
          </h3>
          <p style={{ margin: 0, fontSize: '14px', color: '#7F8C8D' }}>
            Ajoutez l'app à votre écran d'accueil pour un accès rapide
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={handleInstall}
          style={{
            flex: 1,
            padding: '12px 20px',
            background: '#009543',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#007a35';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = '#009543';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          Installer
        </button>
        <button
          onClick={handleDismiss}
          style={{
            padding: '12px 20px',
            background: 'transparent',
            color: '#7F8C8D',
            border: '1px solid #E1E8ED',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#F8F9FA';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          Plus tard
        </button>
      </div>
    </div>
  );
};

export default PWAInstallPrompt;

