import { useState, useEffect } from 'react';
import { isAppInstalled } from '../utils/pwa';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const InstallPWAButton = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Vérifier si l'app est déjà installée
    setIsInstalled(isAppInstalled());

    // Écouter l'événement beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      // Empêcher l'affichage automatique de la bannière
      e.preventDefault();
      // Sauvegarder l'événement pour l'utiliser plus tard
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      console.log('[PWA] Événement beforeinstallprompt capturé');
    };

    // Écouter l'événement appinstalled
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      console.log('[PWA] Application installée avec succès');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Pour Android : vérifier si l'événement est déjà disponible (peut arriver avant le montage du composant)
    // Attendre un peu pour que le service worker soit prêt
    const checkDeferredPrompt = setTimeout(() => {
      if ((window as any).deferredPrompt) {
        setDeferredPrompt((window as any).deferredPrompt);
      }
    }, 1000);

    // Vérifier périodiquement si l'app est installée
    const checkInterval = setInterval(() => {
      if (isAppInstalled()) {
        setIsInstalled(true);
      }
    }, 1000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      clearInterval(checkInterval);
      clearTimeout(checkDeferredPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    // Vérifier d'abord si l'événement est disponible dans window (pour Android)
    let promptToUse = deferredPrompt || (window as any).deferredPrompt;

    if (!promptToUse) {
      // Si pas d'événement beforeinstallprompt, afficher des instructions pour l'installation manuelle
      const userAgent = navigator.userAgent.toLowerCase();
      const isIOS = /iphone|ipad|ipod/.test(userAgent);
      const isAndroid = /android/.test(userAgent);
      
      if (isIOS) {
        alert('Pour installer l\'application sur iOS:\n\n1. Appuyez sur le bouton Partager (en bas de l\'écran)\n2. Faites défiler et sélectionnez "Sur l\'écran d\'accueil"\n3. Appuyez sur "Ajouter"');
      } else if (isAndroid) {
        // Instructions plus détaillées pour Android
        const message = 'Pour installer l\'application sur Android:\n\n' +
          'Option 1 (Recommandé):\n' +
          '1. Ouvrez le menu du navigateur (⋮ en haut à droite)\n' +
          '2. Cherchez "Installer l\'application" ou "Ajouter à l\'écran d\'accueil"\n' +
          '3. Appuyez dessus et confirmez\n\n' +
          'Option 2:\n' +
          '1. Cherchez l\'icône d\'installation (➕) dans la barre d\'adresse\n' +
          '2. Appuyez dessus et suivez les instructions';
        alert(message);
      } else {
        // Pour les navigateurs desktop (Chrome, Edge, etc.)
        alert('Pour installer l\'application:\n\n1. Cherchez l\'icône d\'installation (➕) dans la barre d\'adresse de votre navigateur\n2. Cliquez dessus et suivez les instructions\n3. Ou utilisez le menu du navigateur (⋮) > "Installer l\'application"');
      }
      return;
    }

    try {
      // Afficher l'invite d'installation native
      await promptToUse.prompt();
      
      // Attendre le choix de l'utilisateur
      const { outcome } = await promptToUse.userChoice;
      
      if (outcome === 'accepted') {
        console.log('[PWA] L\'utilisateur a accepté l\'installation');
        setIsInstalled(true);
        // L'application sera installée automatiquement, pas besoin de rediriger
      } else {
        console.log('[PWA] L\'utilisateur a refusé l\'installation');
      }
      
      // Réinitialiser l'événement
      setDeferredPrompt(null);
      (window as any).deferredPrompt = null;
    } catch (error) {
      console.error('[PWA] Erreur lors de l\'installation:', error);
      // En cas d'erreur, afficher un message d'aide spécifique pour Android
      const userAgent = navigator.userAgent.toLowerCase();
      const isAndroid = /android/.test(userAgent);
      
      if (isAndroid) {
        alert('Pour installer l\'application sur Android:\n\n1. Ouvrez le menu du navigateur (⋮)\n2. Sélectionnez "Installer l\'application" ou "Ajouter à l\'écran d\'accueil"\n3. Confirmez l\'installation');
      } else {
        alert('Une erreur est survenue lors de l\'installation. Veuillez utiliser le menu de votre navigateur pour installer l\'application manuellement.');
      }
    }
  };

  // Ne pas afficher si déjà installée
  if (isInstalled) {
    return (
      <div className="install-pwa-installed">
        <div className="install-icon">✅</div>
        <div className="install-text">
          <strong>Application installée</strong>
          <span>L'application est déjà installée sur votre appareil</span>
        </div>
      </div>
    );
  }

  // Toujours afficher le bouton, même si l'installation native n'est pas disponible
  return (
    <div className="install-pwa-container">
      <button
        onClick={handleInstallClick}
        className="btn btn-primary btn-large install-pwa-btn"
        aria-label="Installer l'application"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span>Installer l'application</span>
      </button>
      <p className="install-pwa-hint">
        {deferredPrompt 
          ? "Installez l'application pour un accès rapide et une meilleure expérience"
          : "Cliquez pour accéder à l'application ou suivez les instructions de votre navigateur pour l'installer"}
      </p>
    </div>
  );
};

export default InstallPWAButton;

