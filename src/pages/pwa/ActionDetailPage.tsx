import { useParams, useNavigate, Link } from 'react-router-dom';
import { LocalAction } from '../../types/pwa';

const ActionDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Même liste d'actions que dans ActionsLocalesPage
  const mockActions: LocalAction[] = [
    {
      id: '1',
      title: 'Réunion de mobilisation - Brazzaville',
      description: 'Réunion d\'information et de mobilisation pour les citoyens de Brazzaville',
      type: 'reunion',
      location: {
        city: 'Brazzaville',
        district: 'Centre-ville',
        address: 'Salle des fêtes, Avenue de la République',
        coordinates: { lat: -4.2634, lng: 15.2429 }
      },
      date: new Date('2024-02-15T18:00:00'),
      contact: {
        name: 'Jean Mboumba',
        phone: '+242 06 123 4567',
        email: 'jean.mboumba@campagne.cg'
      },
      participants: 45,
      imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop'
    },
    {
      id: '2',
      title: 'Sensibilisation - Pointe-Noire',
      description: 'Action de sensibilisation dans les quartiers de Pointe-Noire',
      type: 'sensibilisation',
      location: {
        city: 'Pointe-Noire',
        district: 'Loandjili',
        coordinates: { lat: -4.7761, lng: 11.8635 }
      },
      date: new Date('2024-02-18T14:00:00'),
      contact: {
        name: 'Marie Nzouzi',
        phone: '+242 05 987 6543'
      },
      participants: 30,
      imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop'
    },
    {
      id: '3',
      title: 'Événement - Dolisie',
      description: 'Grand événement de campagne avec le candidat',
      type: 'evenement',
      location: {
        city: 'Dolisie',
        address: 'Stade municipal',
        coordinates: { lat: -4.1994, lng: 12.6739 }
      },
      date: new Date('2024-02-20T16:00:00'),
      participants: 200,
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop'
    }
  ];

  const action = mockActions.find(a => a.id === id);

  if (!action) {
    return (
      <div className="pwa-container">
        <div className="pwa-page-header">
          <Link to="/pwa/actions-locales" className="pwa-back-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Retour</span>
          </Link>
        </div>
        <div className="no-action">
          <p>Action introuvable</p>
          <Link to="/pwa/actions-locales" className="btn btn-primary">Retour aux actions</Link>
        </div>
      </div>
    );
  }

  const getActionTypeLabel = (type: string): string => {
    const labels: Record<string, string> = {
      reunion: 'Réunion',
      sensibilisation: 'Sensibilisation',
      evenement: 'Événement',
      autre: 'Autre'
    };
    return labels[type] || type;
  };

  const getActionTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      reunion: '#009543',
      sensibilisation: '#FBD64A',
      evenement: '#DC241F',
      autre: '#7F8C8D'
    };
    return colors[type] || '#7F8C8D';
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleJoinAction = () => {
    alert('Merci ! Vous êtes inscrit à cette action. Vous recevrez un rappel.');
    navigate('/pwa/actions-locales');
  };

  return (
    <div className="pwa-container">
      {/* En-tête */}
      <div className="pwa-page-header">
        <button 
          onClick={() => navigate(-1)}
          className="pwa-back-button"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>Retour</span>
        </button>
      </div>

      {/* Détails de l'action */}
      <article className="action-detail">
        {action.imageUrl && (
          <div className="action-detail-image-wrapper">
            <img 
              src={action.imageUrl} 
              alt={action.title}
              className="action-detail-image"
            />
            <div 
              className="action-detail-type-badge"
              style={{ backgroundColor: getActionTypeColor(action.type) }}
            >
              {getActionTypeLabel(action.type)}
            </div>
          </div>
        )}

        <div className="action-detail-content">
          <div className="action-detail-header">
            <h1 className="action-detail-title">{action.title}</h1>
            {action.participants && (
              <div className="action-detail-participants">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <span>{action.participants} participants</span>
              </div>
            )}
          </div>

          <p className="action-detail-description">{action.description}</p>

          <div className="action-detail-info">
            <div className="action-detail-info-item">
              <div className="action-detail-info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="action-detail-info-content">
                <div className="action-detail-info-label">Lieu</div>
                <div className="action-detail-info-value">
                  {action.location.city}
                  {action.location.district && ` - ${action.location.district}`}
                </div>
                {action.location.address && (
                  <div className="action-detail-info-address">{action.location.address}</div>
                )}
              </div>
            </div>

            <div className="action-detail-info-item">
              <div className="action-detail-info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
              </div>
              <div className="action-detail-info-content">
                <div className="action-detail-info-label">Date et heure</div>
                <div className="action-detail-info-value">{formatDate(action.date)}</div>
              </div>
            </div>

            {action.contact && (
              <div className="action-detail-info-item">
                <div className="action-detail-info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div className="action-detail-info-content">
                  <div className="action-detail-info-label">Contact</div>
                  <div className="action-detail-info-value">{action.contact.name}</div>
                  {action.contact.phone && (
                    <a href={`tel:${action.contact.phone}`} className="action-detail-contact-link">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                      {action.contact.phone}
                    </a>
                  )}
                  {action.contact.email && (
                    <a href={`mailto:${action.contact.email}`} className="action-detail-contact-link">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                      {action.contact.email}
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleJoinAction}
            className="btn btn-primary btn-full action-detail-join-btn"
          >
            Rejoindre cette action
          </button>
        </div>
      </article>
    </div>
  );
};

export default ActionDetailPage;

