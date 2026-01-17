import { Link } from 'react-router-dom';

interface Actualite {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  category: string;
  author: string;
  date: Date;
  readTime: number;
}

const ActualitesPage = () => {

  // Actualités fictives
  const mockActualites: Actualite[] = [
    {
      id: '1',
      title: 'Lancement du nouveau programme de développement local',
      excerpt: 'Un nouveau programme ambitieux pour le développement des communautés locales a été annoncé aujourd\'hui.',
      content: 'Le candidat a dévoilé un programme complet pour le développement local...',
      imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop',
      category: 'Politique',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 2 * 60 * 60000), // Il y a 2 heures
      readTime: 3
    },
    {
      id: '2',
      title: 'Grande mobilisation citoyenne à Brazzaville',
      excerpt: 'Des milliers de citoyens se sont rassemblés pour soutenir le mouvement et participer au changement.',
      content: 'La grande mobilisation de Brazzaville a rassemblé des milliers de participants...',
      imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop',
      category: 'Mobilisation',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 5 * 60 * 60000), // Il y a 5 heures
      readTime: 5
    },
    {
      id: '3',
      title: 'Nouvelles mesures pour l\'éducation',
      excerpt: 'Des initiatives importantes pour améliorer l\'accès à l\'éducation ont été présentées.',
      content: 'Le programme éducatif comprend plusieurs mesures innovantes...',
      imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=400&fit=crop',
      category: 'Éducation',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 24 * 60 * 60000), // Il y a 1 jour
      readTime: 4
    },
    {
      id: '4',
      title: 'Visite dans les quartiers de Pointe-Noire',
      excerpt: 'Le candidat a rencontré les habitants pour écouter leurs préoccupations et partager sa vision.',
      content: 'Une journée riche en échanges avec les citoyens de Pointe-Noire...',
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop',
      category: 'Déplacement',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 2 * 24 * 60 * 60000), // Il y a 2 jours
      readTime: 6
    },
    {
      id: '5',
      title: 'Programme économique pour la croissance',
      excerpt: 'Un plan économique détaillé pour stimuler la croissance et créer des emplois.',
      content: 'Le nouveau programme économique vise à créer des opportunités...',
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop',
      category: 'Économie',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 3 * 24 * 60 * 60000), // Il y a 3 jours
      readTime: 7
    },
    {
      id: '6',
      title: 'Initiative pour la santé publique',
      excerpt: 'Nouvelle initiative pour améliorer l\'accès aux soins de santé dans tout le pays.',
      content: 'Un programme complet pour renforcer le système de santé...',
      imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop',
      category: 'Santé',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 4 * 24 * 60 * 60000), // Il y a 4 jours
      readTime: 5
    }
  ];

  const filteredActualites = mockActualites;

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (60 * 60000));
    const days = Math.floor(hours / 24);

    if (hours < 1) return 'À l\'instant';
    if (hours < 24) return `Il y a ${hours}h`;
    if (days < 7) return `Il y a ${days}j`;
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  };

  return (
    <div className="pwa-container">
      {/* En-tête */}
      <div className="pwa-page-header">
        <Link to="/pwa/dashboard" className="pwa-back-button">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          <span>Retour</span>
        </Link>
      </div>

      {/* Liste des actualités */}
      <section className="actualites-list">
        {filteredActualites.length === 0 ? (
          <div className="no-actualites">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ opacity: 0.3 }}>
              <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path>
              <rect x="7" y="7" width="6" height="4"></rect>
              <rect x="7" y="13" width="8" height="2"></rect>
            </svg>
            <p>Aucune actualité dans cette catégorie</p>
          </div>
        ) : (
          <div className="actualites-grid">
            {filteredActualites.map((actualite) => (
              <article key={actualite.id} className="actualite-card">
                {actualite.imageUrl && (
                  <div className="actualite-image-wrapper">
                    <img 
                      src={actualite.imageUrl} 
                      alt={actualite.title}
                      className="actualite-image"
                    />
                    <div className="actualite-category-badge">{actualite.category}</div>
                  </div>
                )}
                <div className="actualite-content">
                  <div className="actualite-meta">
                    <span className="actualite-author">{actualite.author}</span>
                    <span className="actualite-separator">•</span>
                    <span className="actualite-date">{formatDate(actualite.date)}</span>
                    <span className="actualite-separator">•</span>
                    <span className="actualite-read-time">{actualite.readTime} min</span>
                  </div>
                  <h3 className="actualite-title">{actualite.title}</h3>
                  <p className="actualite-excerpt">{actualite.excerpt}</p>
                  <Link to={`/pwa/actualites/${actualite.id}`} className="actualite-read-more">
                    Lire la suite
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ActualitesPage;

