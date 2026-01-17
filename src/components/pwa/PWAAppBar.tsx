import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePWA } from '../../contexts/PWAContext';

interface PWAAppBarProps {
  title?: string;
  showMenu?: boolean;
  showFavorite?: boolean;
  showSearch?: boolean;
  showNotifications?: boolean;
  onMenuClick?: () => void;
  onFavoriteClick?: () => void;
  onSearchClick?: () => void;
  onNotificationClick?: () => void;
  onMoreClick?: () => void;
}

const PWAAppBar = ({ 
  title = 'Page title',
  showMenu = true,
  showFavorite = false,
  showSearch = false,
  showNotifications = true,
  onMenuClick,
  onFavoriteClick,
  onSearchClick,
  onNotificationClick,
  onMoreClick
}: PWAAppBarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { notifications } = usePWA();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);

  const unreadCount = notifications ? notifications.filter(n => !n.read).length : 0;
  
  // Masquer l'icône de notification si on est sur la page des notifications
  const shouldShowNotifications = showNotifications && location.pathname !== '/pwa/notifications';

  const handleMenuClick = () => {
    if (onMenuClick) {
      onMenuClick();
    } else {
      setMenuOpen(!menuOpen);
    }
  };

  const handleFavoriteClick = () => {
    if (onFavoriteClick) {
      onFavoriteClick();
    }
  };

  const handleSearchClick = () => {
    if (onSearchClick) {
      onSearchClick();
    }
  };

  const handleNotificationClick = () => {
    if (onNotificationClick) {
      onNotificationClick();
    } else {
      navigate('/pwa/notifications');
    }
  };

  const handleMoreClick = () => {
    if (onMoreClick) {
      onMoreClick();
    } else {
      setMoreMenuOpen(!moreMenuOpen);
    }
  };

  return (
    <>
      <header className="pwa-top-appbar">
        <div className="pwa-appbar-content">
          {/* Menu Icon (Left) */}
          {showMenu && (
            <button 
              className="pwa-appbar-icon-btn pwa-appbar-menu" 
              onClick={handleMenuClick}
              aria-label="Menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          )}

          {/* Page Title (Center) */}
          <h1 className="pwa-appbar-title">{title}</h1>

          {/* Action Icons (Right) */}
          <div className="pwa-appbar-actions">
            {showFavorite && (
              <button 
                className="pwa-appbar-icon-btn pwa-appbar-favorite" 
                onClick={handleFavoriteClick}
                aria-label="Favoris"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            )}

            {showSearch && (
              <button 
                className="pwa-appbar-icon-btn pwa-appbar-search" 
                onClick={handleSearchClick}
                aria-label="Rechercher"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </button>
            )}

            {shouldShowNotifications && (
              <button 
                className="pwa-appbar-icon-btn pwa-appbar-notifications" 
                onClick={handleNotificationClick}
                aria-label="Notifications"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>
                {unreadCount > 0 && (
                  <span className="pwa-notification-badge">{unreadCount > 9 ? '9+' : unreadCount}</span>
                )}
              </button>
            )}

            <button 
              className="pwa-appbar-icon-btn pwa-appbar-more" 
              onClick={handleMoreClick}
              aria-label="Plus d'options"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="5" r="1.5" fill="currentColor"></circle>
                <circle cx="12" cy="12" r="1.5" fill="currentColor"></circle>
                <circle cx="12" cy="19" r="1.5" fill="currentColor"></circle>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar Menu */}
      {menuOpen && (
        <>
          <div className="pwa-sidebar-overlay" onClick={() => setMenuOpen(false)}></div>
          <nav className="pwa-sidebar-menu">
            <div className="pwa-sidebar-header">
              <h2>Menu</h2>
              <button 
                className="pwa-sidebar-close" 
                onClick={() => setMenuOpen(false)}
                aria-label="Fermer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <ul className="pwa-sidebar-list">
              <li>
                <a href="/pwa/profil" onClick={() => setMenuOpen(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                  <span>Mon profil</span>
                </a>
              </li>
              <li>
                <a href="/pwa/badges" onClick={() => setMenuOpen(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"></path>
                  </svg>
                  <span>Mes badges</span>
                </a>
              </li>
              <li className="pwa-sidebar-divider"></li>
              <li>
                <a href="/" onClick={() => setMenuOpen(false)}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                  <span>Site principal</span>
                </a>
              </li>
              <li className="pwa-sidebar-divider"></li>
              <li>
                <a 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    setMenuOpen(false);
                    // Déconnexion : supprimer les données de session
                    localStorage.removeItem('pwa-logged-in');
                    localStorage.removeItem('pwa-splash-shown');
                    // Rediriger vers la page de connexion
                    navigate('/pwa/login');
                  }}
                  className="pwa-sidebar-logout"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  <span>Déconnexion</span>
                </a>
              </li>
            </ul>
          </nav>
        </>
      )}

      {/* More Menu Dropdown */}
      {moreMenuOpen && (
        <>
          <div className="pwa-dropdown-overlay" onClick={() => setMoreMenuOpen(false)}></div>
          <div className="pwa-more-menu">
            <button onClick={() => { setMoreMenuOpen(false); navigate('/pwa/profil'); }}>
              Paramètres
            </button>
            <button onClick={() => { setMoreMenuOpen(false); }}>
              Aide
            </button>
            <button onClick={() => { setMoreMenuOpen(false); }}>
              À propos
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default PWAAppBar;

