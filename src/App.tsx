import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import SiteLayout from './layouts/SiteLayout';
import PWALayout from './layouts/PWALayout';
import HomePage from './pages/HomePage';
import ProjetsPage from './pages/ProjetsPage';
import ActualitesPage from './pages/ActualitesPage';
import DashboardPage from './pages/pwa/DashboardPage';
import EngagementPage from './pages/pwa/EngagementPage';
import ActionsLocalesPage from './pages/pwa/ActionsLocalesPage';
import PartagePage from './pages/pwa/PartagePage';
import ProfilPage from './pages/pwa/ProfilPage';
import BadgesPage from './pages/pwa/BadgesPage';

// Composant pour rediriger vers /pwa/dashboard si on est en mode PWA standalone
const PWARedirect = () => {
  const location = useLocation();
  
  useEffect(() => {
    // Vérifier si on est en mode PWA standalone
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                        (window.navigator as any).standalone;
    
    // Si on est en mode PWA et qu'on est sur la page d'accueil, rediriger vers /pwa/dashboard
    if (isStandalone && (location.pathname === '/' || location.pathname === '')) {
      window.location.replace('/pwa/dashboard');
    }
  }, [location]);
  
  return null;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirection automatique pour PWA standalone */}
        <Route path="/" element={
          <>
            <PWARedirect />
            <SiteLayout>
              <HomePage />
            </SiteLayout>
          </>
        } />
        {/* Routes du site principal - Layout séparé */}
        <Route path="/" element={
          <SiteLayout>
            <HomePage />
          </SiteLayout>
        } />
        <Route path="/projets" element={
          <SiteLayout hideNavbar={true}>
            <ProjetsPage />
          </SiteLayout>
        } />
        <Route path="/actualites" element={
          <SiteLayout hideNavbar={true}>
            <ActualitesPage />
          </SiteLayout>
        } />
        
        {/* Routes PWA - Layout séparé avec PWAProvider */}
        <Route path="/pwa" element={
          <PWALayout pageTitle="Tableau de bord">
            <DashboardPage />
          </PWALayout>
        } />
        <Route path="/pwa/dashboard" element={
          <PWALayout pageTitle="Tableau de bord">
            <DashboardPage />
          </PWALayout>
        } />
        <Route path="/pwa/engagement" element={
          <PWALayout pageTitle="Mon engagement">
            <EngagementPage />
          </PWALayout>
        } />
        <Route path="/pwa/actions-locales" element={
          <PWALayout pageTitle="Actions locales">
            <ActionsLocalesPage />
          </PWALayout>
        } />
        <Route path="/pwa/partage" element={
          <PWALayout pageTitle="Partager">
            <PartagePage />
          </PWALayout>
        } />
        <Route path="/pwa/profil" element={
          <PWALayout pageTitle="Mon profil">
            <ProfilPage />
          </PWALayout>
        } />
        <Route path="/pwa/badges" element={
          <PWALayout pageTitle="Mes badges">
            <BadgesPage />
          </PWALayout>
        } />
      </Routes>
    </Router>
  );
}

export default App;

