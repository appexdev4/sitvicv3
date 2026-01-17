import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
import NotificationsPage from './pages/pwa/NotificationsPage';
import ActualitesPWAPage from './pages/pwa/ActualitesPage';
import ActualiteDetailPage from './pages/pwa/ActualiteDetailPage';
import ActionDetailPage from './pages/pwa/ActionDetailPage';
import SignupPage from './pages/pwa/SignupPage';
import LoginPage from './pages/pwa/LoginPage';

function App() {
  return (
    <Router>
      <Routes>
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
        <Route path="/pwa/actions-locales/:id" element={
          <PWALayout pageTitle="Détails de l'action">
            <ActionDetailPage />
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
        <Route path="/pwa/notifications" element={
          <PWALayout pageTitle="Notifications">
            <NotificationsPage />
          </PWALayout>
        } />
        <Route path="/pwa/actualites" element={
          <PWALayout pageTitle="Actualités">
            <ActualitesPWAPage />
          </PWALayout>
        } />
        <Route path="/pwa/actualites/:id" element={
          <PWALayout pageTitle="Actualité">
            <ActualiteDetailPage />
          </PWALayout>
        } />
        <Route path="/pwa/signup" element={<SignupPage />} />
        <Route path="/pwa/login" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;

