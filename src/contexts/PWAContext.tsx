import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserStatus, UserRole, Badge, Notification, UserProfile, LocalAction } from '../types/pwa';
import { 
  registerServiceWorker, 
  requestNotificationPermission,
  isAppInstalled,
  isOnline,
  onConnectionChange,
  saveToLocalStorage,
  loadFromLocalStorage
} from '../utils/pwa';

interface PWAContextType {
  // État utilisateur
  userStatus: UserStatus | null;
  userProfile: UserProfile | null;
  setUserStatus: (status: UserStatus) => void;
  setUserProfile: (profile: UserProfile) => void;
  
  // PWA
  isInstalled: boolean;
  isOnline: boolean;
  serviceWorkerRegistered: boolean;
  
  // Actions
  updateRole: (role: UserRole) => void;
  addBadge: (badge: Badge) => void;
  addPoints: (points: number) => void;
  completeAction: () => void;
  addShare: () => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (id: string) => void;
  
  // Actions locales
  localActions: LocalAction[];
  setLocalActions: (actions: LocalAction[]) => void;
}

const PWAContext = createContext<PWAContextType | undefined>(undefined);

export function PWAProvider({ children }: { children: ReactNode }) {
  const [userStatus, setUserStatusState] = useState<UserStatus | null>(null);
  const [userProfile, setUserProfileState] = useState<UserProfile | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isOnlineState, setIsOnlineState] = useState(true);
  const [serviceWorkerRegistered, setServiceWorkerRegistered] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [localActions, setLocalActions] = useState<LocalAction[]>([]);

  // Initialisation
  useEffect(() => {
    // Charger les données depuis le localStorage
    const savedStatus = loadFromLocalStorage<UserStatus>('userStatus');
    const savedProfile = loadFromLocalStorage<UserProfile>('userProfile');
    const savedNotifications = loadFromLocalStorage<Notification[]>('notifications');
    
    if (savedStatus) {
      setUserStatusState(savedStatus);
    } else {
      // État par défaut
      setUserStatusState({
        role: 'visiteur',
        level: 1,
        points: 0,
        badges: [],
        actionsCompleted: 0,
        sharesCount: 0
      });
    }
    
    if (savedProfile) {
      setUserProfileState(savedProfile);
    }
    
    // Si aucune notification sauvegardée, créer des notifications fictives
    if (!savedNotifications || savedNotifications.length === 0) {
      const mockNotifications: Notification[] = [
        {
          id: '1',
          type: 'actualite',
          title: 'Nouvelle actualité',
          message: 'Découvrez les dernières actualités de la campagne. Le candidat a annoncé de nouvelles mesures pour le développement du pays.',
          url: '/pwa/actualites',
          read: false,
          createdAt: new Date(Date.now() - 30 * 60000) // Il y a 30 minutes
        },
        {
          id: '2',
          type: 'deplacement',
          title: 'Déplacement à Brazzaville',
          message: 'Le candidat sera présent à Brazzaville demain pour une grande mobilisation. Rejoignez-nous à 14h au Stade de la Révolution.',
          url: '/pwa/actions-locales',
          read: false,
          createdAt: new Date(Date.now() - 2 * 60 * 60000) // Il y a 2 heures
        },
        {
          id: '3',
          type: 'mobilisation',
          title: 'Appel à mobilisation',
          message: 'Nous avons besoin de vous ! Participez à notre action de sensibilisation ce week-end dans votre quartier.',
          url: '/pwa/engagement',
          read: true,
          createdAt: new Date(Date.now() - 24 * 60 * 60000) // Il y a 1 jour
        },
        {
          id: '4',
          type: 'action-urgente',
          title: 'Action urgente - Inscription',
          message: 'Dernière chance ! Inscrivez-vous avant demain pour participer à l\'événement de mobilisation de Pointe-Noire.',
          url: '/pwa/actions-locales',
          read: false,
          createdAt: new Date(Date.now() - 3 * 60 * 60000) // Il y a 3 heures
        },
        {
          id: '5',
          type: 'actualite',
          title: 'Nouveau projet annoncé',
          message: 'Un nouveau projet de développement local a été annoncé. Découvrez tous les détails dans la section Projets.',
          url: '/projets',
          read: true,
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60000) // Il y a 2 jours
        },
        {
          id: '6',
          type: 'mobilisation',
          title: 'Félicitations !',
          message: 'Vous avez débloqué un nouveau badge ! Continuez votre engagement pour en débloquer d\'autres.',
          url: '/pwa/badges',
          read: false,
          createdAt: new Date(Date.now() - 5 * 60 * 60000) // Il y a 5 heures
        },
        {
          id: '7',
          type: 'deplacement',
          title: 'Prochain déplacement',
          message: 'Le candidat sera à Dolisie la semaine prochaine. Restez informé pour connaître le programme détaillé.',
          read: true,
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60000) // Il y a 3 jours
        }
      ];
      setNotifications(mockNotifications);
    } else {
      setNotifications(savedNotifications);
    }
    
    // Vérifier si l'app est installée
    setIsInstalled(isAppInstalled());
    
    // Vérifier la connexion
    setIsOnlineState(isOnline());
    
    // Enregistrer le Service Worker
    registerServiceWorker().then((registration) => {
      if (registration) {
        setServiceWorkerRegistered(true);
      }
    });
    
    // Demander la permission pour les notifications
    requestNotificationPermission();
    
    // Écouter les changements de connexion
    const unsubscribe = onConnectionChange((online) => {
      setIsOnlineState(online);
    });
    
    return () => {
      unsubscribe();
    };
  }, []);

  // Sauvegarder les changements
  useEffect(() => {
    if (userStatus) {
      saveToLocalStorage('userStatus', userStatus);
    }
  }, [userStatus]);

  useEffect(() => {
    if (userProfile) {
      saveToLocalStorage('userProfile', userProfile);
    }
  }, [userProfile]);

  useEffect(() => {
    saveToLocalStorage('notifications', notifications);
  }, [notifications]);

  const setUserStatus = (status: UserStatus) => {
    setUserStatusState(status);
  };

  const setUserProfile = (profile: UserProfile) => {
    setUserProfileState(profile);
  };

  const updateRole = (role: UserRole) => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        role,
        level: role === 'militant' ? 3 : role === 'ambassadeur' ? 2 : role === 'sympathisant' ? 1 : 0
      };
      setUserStatus(newStatus);
    }
  };

  const addBadge = (badge: Badge) => {
    if (userStatus && !userStatus.badges.find(b => b.id === badge.id)) {
      const newStatus = {
        ...userStatus,
        badges: [...userStatus.badges, { ...badge, unlockedAt: new Date() }]
      };
      setUserStatus(newStatus);
    }
  };

  const addPoints = (points: number) => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        points: userStatus.points + points,
        level: Math.floor((userStatus.points + points) / 100) + 1
      };
      setUserStatus(newStatus);
    }
  };

  const completeAction = () => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        actionsCompleted: userStatus.actionsCompleted + 1
      };
      setUserStatus(newStatus);
      addPoints(10);
    }
  };

  const addShare = () => {
    if (userStatus) {
      const newStatus = {
        ...userStatus,
        sharesCount: userStatus.sharesCount + 1
      };
      setUserStatus(newStatus);
      addPoints(5);
    }
  };

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif => notif.id === id ? { ...notif, read: true } : notif)
    );
  };

  return (
    <PWAContext.Provider
      value={{
        userStatus,
        userProfile,
        setUserStatus,
        setUserProfile,
        isInstalled,
        isOnline: isOnlineState,
        serviceWorkerRegistered,
        updateRole,
        addBadge,
        addPoints,
        completeAction,
        addShare,
        notifications,
        addNotification,
        markNotificationAsRead,
        localActions,
        setLocalActions
      }}
    >
      {children}
    </PWAContext.Provider>
  );
}

export function usePWA() {
  const context = useContext(PWAContext);
  if (context === undefined) {
    throw new Error('usePWA must be used within a PWAProvider');
  }
  return context;
}
