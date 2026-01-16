import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Note: Le Service Worker est automatiquement enregistré par vite-plugin-pwa
// Pas besoin d'appeler registerServiceWorker() manuellement

// Capturer l'événement beforeinstallprompt globalement pour Android
// Cela permet de le stocker et de l'utiliser même si le composant n'est pas encore monté
window.addEventListener('beforeinstallprompt', (e) => {
  // Empêcher l'affichage automatique de la bannière
  e.preventDefault();
  // Stocker l'événement globalement pour qu'il soit accessible partout
  (window as any).deferredPrompt = e;
  console.log('[PWA] Événement beforeinstallprompt capturé globalement');
});

