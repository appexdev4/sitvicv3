import { ReactNode, useState, useEffect } from 'react';
import { PWAProvider } from '../contexts/PWAContext';
import PWAAppBar from '../components/pwa/PWAAppBar';
import PWATabBar from '../components/pwa/PWATabBar';
import SplashScreen from '../components/pwa/SplashScreen';
import LoginPage from '../pages/pwa/LoginPage';

interface PWALayoutProps {
  children: ReactNode;
  pageTitle?: string;
}

const PWALayout = ({ children, pageTitle }: PWALayoutProps) => {
  const [showSplash, setShowSplash] = useState<boolean | null>(null);
  const [showLogin, setShowLogin] = useState<boolean | null>(null);

  // Vérifier le localStorage au montage du composant
  useEffect(() => {
    // En mode développement, on peut forcer l'affichage avec ?splash=true dans l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const forceSplash = urlParams.get('splash') === 'true';
    
    if (forceSplash) {
      // Forcer la réinitialisation pour tester
      localStorage.removeItem('pwa-splash-shown');
      localStorage.removeItem('pwa-logged-in');
      setShowSplash(true);
      setShowLogin(false);
    } else {
      const splashShown = localStorage.getItem('pwa-splash-shown');
      const userLoggedIn = localStorage.getItem('pwa-logged-in') === 'true';
      
      // Si la splash n'a jamais été montrée, la montrer
      if (splashShown !== 'true') {
        setShowSplash(true);
        setShowLogin(false);
      } else {
        // Si la splash a été montrée, vérifier si l'utilisateur est connecté
        setShowSplash(false);
        setShowLogin(!userLoggedIn);
      }
    }
  }, []);

  const handleSplashComplete = () => {
    localStorage.setItem('pwa-splash-shown', 'true');
    setShowSplash(false);
    // Après la splash, toujours montrer la page de login
    setShowLogin(true);
  };

  const handleLoginComplete = () => {
    localStorage.setItem('pwa-logged-in', 'true');
    setShowLogin(false);
  };

  // Attendre que la vérification soit terminée avant d'afficher quoi que ce soit
  if (showSplash === null || showLogin === null) {
    return null; // ou un loader si vous voulez
  }

  return (
    <PWAProvider>
      {showSplash ? (
        <SplashScreen onStart={handleSplashComplete} />
      ) : showLogin ? (
        <LoginPage onLoginComplete={handleLoginComplete} />
      ) : (
        <div className="pwa-app">
          <PWAAppBar title={pageTitle} />
          <main className="pwa-main">
            {children}
          </main>
          <PWATabBar />
        </div>
      )}
    </PWAProvider>
  );
};

export default PWALayout;

