import { useParams, Link, useNavigate } from 'react-router-dom';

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

const ActualiteDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Même liste d'actualités que dans ActualitesPage
  const mockActualites: Actualite[] = [
    {
      id: '1',
      title: 'Lancement du nouveau programme de développement local',
      excerpt: 'Un nouveau programme ambitieux pour le développement des communautés locales a été annoncé aujourd\'hui.',
      content: 'Le candidat a dévoilé un programme complet pour le développement local qui vise à transformer les communautés à travers le pays. Ce programme comprend plusieurs initiatives majeures :\n\n• Création de centres de développement communautaire dans chaque département\n• Formation de 10 000 jeunes entrepreneurs locaux\n• Investissement de 500 millions de francs CFA dans des projets locaux\n• Mise en place de programmes de microfinance pour soutenir les petites entreprises\n\nCe programme s\'inscrit dans la vision 2026-2031 et vise à créer des opportunités économiques durables au niveau local. Les citoyens sont invités à participer activement à ces initiatives pour construire ensemble un Congo prospère.',
      imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop',
      category: 'Politique',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 2 * 60 * 60000),
      readTime: 3
    },
    {
      id: '2',
      title: 'Grande mobilisation citoyenne à Brazzaville',
      excerpt: 'Des milliers de citoyens se sont rassemblés pour soutenir le mouvement et participer au changement.',
      content: 'La grande mobilisation de Brazzaville a rassemblé des milliers de participants venus de tous les quartiers de la capitale. L\'événement, qui s\'est tenu au Stade de la Révolution, a été un moment fort de la campagne.\n\nLes participants ont pu écouter le candidat présenter sa vision pour l\'avenir du pays et échanger directement avec lui. Plusieurs thèmes ont été abordés :\n\n• Le développement économique et la création d\'emplois\n• L\'amélioration des infrastructures\n• L\'éducation et la formation des jeunes\n• La santé et l\'accès aux soins\n\nCette mobilisation démontre l\'engagement des citoyens pour le changement et leur volonté de participer activement à la construction d\'un avenir meilleur. D\'autres mobilisations sont prévues dans les prochaines semaines dans différentes villes du pays.',
      imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=400&fit=crop',
      category: 'Mobilisation',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 5 * 60 * 60000),
      readTime: 5
    },
    {
      id: '3',
      title: 'Nouvelles mesures pour l\'éducation',
      excerpt: 'Des initiatives importantes pour améliorer l\'accès à l\'éducation ont été présentées.',
      content: 'Le programme éducatif comprend plusieurs mesures innovantes visant à améliorer l\'accès et la qualité de l\'éducation dans tout le pays :\n\n• Construction de 200 nouvelles écoles primaires et secondaires\n• Formation de 5 000 nouveaux enseignants\n• Mise en place de programmes de bourses pour les étudiants méritants\n• Introduction de l\'enseignement numérique dans toutes les écoles\n• Création de centres d\'excellence pour les sciences et technologies\n\nCes mesures visent à garantir que chaque enfant ait accès à une éducation de qualité, quel que soit son lieu de résidence. L\'éducation est considérée comme un pilier fondamental du développement du pays.',
      imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=400&fit=crop',
      category: 'Éducation',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 24 * 60 * 60000),
      readTime: 4
    },
    {
      id: '4',
      title: 'Visite dans les quartiers de Pointe-Noire',
      excerpt: 'Le candidat a rencontré les habitants pour écouter leurs préoccupations et partager sa vision.',
      content: 'Une journée riche en échanges avec les citoyens de Pointe-Noire. Le candidat a visité plusieurs quartiers de la ville pour rencontrer directement les habitants et écouter leurs préoccupations.\n\nLes discussions ont porté sur :\n\n• L\'amélioration des conditions de vie dans les quartiers\n• L\'accès aux services de base (eau, électricité, santé)\n• La création d\'emplois locaux\n• La sécurité et la paix dans les communautés\n\nCes visites de terrain sont essentielles pour comprendre les réalités vécues par les citoyens et adapter les programmes en conséquence. Le candidat s\'est engagé à continuer ces échanges réguliers avec la population.',
      imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop',
      category: 'Déplacement',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 2 * 24 * 60 * 60000),
      readTime: 6
    },
    {
      id: '5',
      title: 'Programme économique pour la croissance',
      excerpt: 'Un plan économique détaillé pour stimuler la croissance et créer des emplois.',
      content: 'Le nouveau programme économique vise à créer des opportunités et stimuler la croissance à travers plusieurs axes stratégiques :\n\n• Investissement de 2 milliards USD dans les secteurs prioritaires\n• Création de 100 000 nouveaux emplois sur 5 ans\n• Soutien aux PME et aux entrepreneurs\n• Développement des secteurs agricole et industriel\n• Promotion des exportations et de l\'innovation\n\nCe programme s\'appuie sur les forces du pays et vise à diversifier l\'économie pour créer une croissance durable et inclusive. Des partenariats avec le secteur privé sont prévus pour maximiser l\'impact de ces investissements.',
      imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop',
      category: 'Économie',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 3 * 24 * 60 * 60000),
      readTime: 7
    },
    {
      id: '6',
      title: 'Initiative pour la santé publique',
      excerpt: 'Nouvelle initiative pour améliorer l\'accès aux soins de santé dans tout le pays.',
      content: 'Un programme complet pour renforcer le système de santé et améliorer l\'accès aux soins :\n\n• Construction de 50 nouveaux centres de santé\n• Formation de 2 000 professionnels de santé\n• Mise en place de programmes de prévention\n• Amélioration de l\'accès aux médicaments essentiels\n• Développement de la médecine de proximité\n\nL\'objectif est de garantir que chaque citoyen ait accès à des soins de qualité, peu importe où il se trouve dans le pays. La santé est un droit fondamental et une priorité absolue du programme.',
      imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop',
      category: 'Santé',
      author: 'Équipe de campagne',
      date: new Date(Date.now() - 4 * 24 * 60 * 60000),
      readTime: 5
    }
  ];

  const actualite = mockActualites.find(a => a.id === id);

  if (!actualite) {
    return (
      <div className="pwa-container">
        <div className="pwa-page-header">
          <Link to="/pwa/actualites" className="pwa-back-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Retour</span>
          </Link>
        </div>
        <div className="no-actualite">
          <p>Actualité introuvable</p>
          <Link to="/pwa/actualites" className="btn btn-primary">Retour aux actualités</Link>
        </div>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

      {/* Article */}
      <article className="actualite-detail">
        {actualite.imageUrl && (
          <div className="actualite-detail-image-wrapper">
            <img 
              src={actualite.imageUrl} 
              alt={actualite.title}
              className="actualite-detail-image"
            />
            <div className="actualite-detail-category-badge">{actualite.category}</div>
          </div>
        )}

        <div className="actualite-detail-content">
          <div className="actualite-detail-meta">
            <span className="actualite-detail-author">{actualite.author}</span>
            <span className="actualite-detail-separator">•</span>
            <span className="actualite-detail-date">{formatDate(actualite.date)}</span>
            <span className="actualite-detail-separator">•</span>
            <span className="actualite-detail-read-time">{actualite.readTime} min de lecture</span>
          </div>

          <h1 className="actualite-detail-title">{actualite.title}</h1>

          <div className="actualite-detail-body">
            {actualite.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="actualite-detail-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="actualite-detail-footer">
            <Link to="/pwa/actualites" className="actualite-detail-back-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
              <span>Retour aux actualités</span>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ActualiteDetailPage;

