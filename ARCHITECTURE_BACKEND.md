# 🏗️ Architecture Backend - Application Citoyenne PWA

## 📊 Analyse des besoins

### Fonctionnalités identifiées

1. **Gestion des utilisateurs**
   - Profils utilisateurs (nom, email, téléphone, localisation)
   - Authentification/Identification
   - Préférences (langue, notifications)

2. **Système de gamification**
   - Points d'engagement
   - Badges et achievements
   - Niveaux et progression
   - Rôles (visiteur, sympathisant, ambassadeur, militant)

3. **Actions locales**
   - CRUD actions terrain
   - Géolocalisation
   - Inscriptions aux actions
   - Gestion des participants

4. **Partage et mobilisation**
   - Contenus à partager (messages, visuels, vidéos)
   - Statistiques de partage
   - Historique des partages

5. **Notifications**
   - Push notifications
   - Notifications in-app
   - Alertes personnalisées

6. **Analytics et statistiques**
   - Statistiques utilisateurs
   - Analytics de campagne
   - Tableaux de bord admin

---

## 🎯 Architecture recommandée : Microservices

### Stack technique

#### **Backend Core**
- **Node.js + TypeScript** (Express/Fastify)
- **NestJS** (Framework microservices recommandé)
- **GraphQL** (API flexible) + **REST** (compatibilité)

#### **Base de données**
- **PostgreSQL** (données relationnelles)
- **Redis** (cache + sessions + queues)
- **MongoDB** (logs + analytics si nécessaire)

#### **Services externes**
- **AWS S3 / Cloudflare R2** (stockage médias)
- **Cloudflare CDN** (distribution assets)
- **SendGrid / AWS SES** (emails)
- **Firebase Cloud Messaging** (push notifications)

#### **Infrastructure**
- **Docker + Kubernetes** (orchestration)
- **Nginx** (reverse proxy + load balancer)
- **RabbitMQ / Apache Kafka** (message queue)
- **Prometheus + Grafana** (monitoring)

---

## 🏛️ Architecture Microservices

### 1. **API Gateway** (`api-gateway`)
**Rôle** : Point d'entrée unique, routing, authentification

**Technologies** :
- NestJS + GraphQL Gateway
- Rate limiting (Redis)
- JWT validation
- Request logging

**Endpoints** :
```
POST /auth/login
POST /auth/register
GET /auth/me
POST /auth/refresh
```

---

### 2. **Service Utilisateurs** (`user-service`)
**Rôle** : Gestion des profils, authentification

**Base de données** : PostgreSQL
- Table `users`
- Table `user_profiles`
- Table `user_sessions`

**Endpoints** :
```
GET    /api/users/:id
PUT    /api/users/:id
GET    /api/users/:id/profile
PUT    /api/users/:id/profile
DELETE /api/users/:id
```

**Fonctionnalités** :
- Authentification JWT
- Gestion des profils
- Préférences utilisateur
- Géolocalisation

---

### 3. **Service Gamification** (`gamification-service`)
**Rôle** : Points, badges, niveaux, rôles

**Base de données** : PostgreSQL
- Table `user_points` (historique)
- Table `user_badges`
- Table `badges` (catalogue)
- Table `user_levels`

**Endpoints** :
```
POST   /api/gamification/points/add
GET    /api/gamification/points/:userId
GET    /api/gamification/badges/:userId
POST   /api/gamification/badges/unlock
GET    /api/gamification/leaderboard
PUT    /api/gamification/role/:userId
```

**Fonctionnalités** :
- Calcul automatique des points
- Déblocage de badges
- Système de niveaux
- Leaderboard
- Évolution des rôles

**Logique métier** :
```typescript
// Exemple de calcul de points
- Action complétée : +10 points
- Partage effectué : +5 points
- Inscription action locale : +15 points
- Niveau = floor(points / 100) + 1
```

---

### 4. **Service Actions Locales** (`local-actions-service`)
**Rôle** : Gestion des actions terrain

**Base de données** : PostgreSQL
- Table `local_actions`
- Table `action_participants`
- Table `action_locations` (géolocalisation)

**Endpoints** :
```
GET    /api/actions
GET    /api/actions/:id
POST   /api/actions
PUT    /api/actions/:id
DELETE /api/actions/:id
POST   /api/actions/:id/join
GET    /api/actions/nearby?lat=...&lng=...&radius=...
GET    /api/actions/city/:city
```

**Fonctionnalités** :
- CRUD actions
- Recherche géolocalisée
- Inscription participants
- Gestion des contacts

**Index PostgreSQL** :
```sql
CREATE INDEX idx_actions_location ON local_actions USING GIST (location);
CREATE INDEX idx_actions_city ON local_actions(city);
CREATE INDEX idx_actions_date ON local_actions(date);
```

---

### 5. **Service Partage** (`share-service`)
**Rôle** : Gestion des contenus partageables

**Base de données** : PostgreSQL
- Table `share_contents`
- Table `user_shares` (historique)
- Table `share_statistics`

**Endpoints** :
```
GET    /api/shares
GET    /api/shares/:id
POST   /api/shares
POST   /api/shares/:id/share
GET    /api/shares/:id/stats
GET    /api/shares/user/:userId/history
```

**Fonctionnalités** :
- CRUD contenus
- Tracking des partages
- Statistiques en temps réel
- Historique utilisateur

---

### 6. **Service Notifications** (`notification-service`)
**Rôle** : Push notifications, notifications in-app

**Base de données** : PostgreSQL + Redis
- Table `notifications`
- Table `notification_preferences`
- Redis : Queue de notifications

**Endpoints** :
```
POST   /api/notifications/send
GET    /api/notifications/user/:userId
PUT    /api/notifications/:id/read
PUT    /api/notifications/preferences/:userId
POST   /api/notifications/push/subscribe
```

**Fonctionnalités** :
- Push notifications (FCM)
- Notifications in-app
- Préférences utilisateur
- Templates de notifications

---

### 7. **Service Analytics** (`analytics-service`)
**Rôle** : Statistiques et analytics

**Base de données** : PostgreSQL + Redis (cache)
- Table `analytics_events`
- Table `user_statistics`
- Table `campaign_metrics`

**Endpoints** :
```
POST   /api/analytics/track
GET    /api/analytics/dashboard
GET    /api/analytics/users/stats
GET    /api/analytics/campaign/stats
```

**Fonctionnalités** :
- Tracking d'événements
- Statistiques temps réel
- Tableaux de bord
- Rapports de campagne

---

## 🗄️ Schéma de base de données

### PostgreSQL - Tables principales

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20) UNIQUE,
  password_hash VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  last_login TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);

-- User Profiles
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255),
  city VARCHAR(100),
  district VARCHAR(100),
  language VARCHAR(10) DEFAULT 'fr',
  notifications_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User Status (Gamification)
CREATE TABLE user_status (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(50) DEFAULT 'visiteur',
  level INTEGER DEFAULT 1,
  points INTEGER DEFAULT 0,
  actions_completed INTEGER DEFAULT 0,
  shares_count INTEGER DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_user_status_user_id ON user_status(user_id);
CREATE INDEX idx_user_status_points ON user_status(points DESC);

-- Points History
CREATE TABLE user_points_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  points INTEGER NOT NULL,
  reason VARCHAR(255),
  action_type VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_points_user_id ON user_points_history(user_id);
CREATE INDEX idx_points_created_at ON user_points_history(created_at DESC);

-- Badges
CREATE TABLE badges (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(255),
  requirement_points INTEGER,
  requirement_actions INTEGER,
  requirement_shares INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- User Badges
CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  badge_id VARCHAR(50) REFERENCES badges(id),
  unlocked_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

CREATE INDEX idx_user_badges_user_id ON user_badges(user_id);

-- Local Actions
CREATE TABLE local_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  type VARCHAR(50) NOT NULL,
  city VARCHAR(100) NOT NULL,
  district VARCHAR(100),
  address TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  date TIMESTAMP NOT NULL,
  contact_name VARCHAR(255),
  contact_phone VARCHAR(20),
  contact_email VARCHAR(255),
  participants_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_actions_city ON local_actions(city);
CREATE INDEX idx_actions_date ON local_actions(date);
CREATE INDEX idx_actions_location ON local_actions USING GIST (
  ll_to_earth(latitude, longitude)
);

-- Action Participants
CREATE TABLE action_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action_id UUID REFERENCES local_actions(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(action_id, user_id)
);

CREATE INDEX idx_participants_action_id ON action_participants(action_id);
CREATE INDEX idx_participants_user_id ON action_participants(user_id);

-- Share Contents
CREATE TABLE share_contents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  image_url VARCHAR(500),
  video_url VARCHAR(500),
  share_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_share_contents_type ON share_contents(type);
CREATE INDEX idx_share_contents_created_at ON share_contents(created_at DESC);

-- User Shares
CREATE TABLE user_shares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content_id UUID REFERENCES share_contents(id) ON DELETE CASCADE,
  platform VARCHAR(50),
  shared_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_user_shares_user_id ON user_shares(user_id);
CREATE INDEX idx_user_shares_content_id ON user_shares(content_id);

-- Notifications
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  url VARCHAR(500),
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(user_id, read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
```

---

## 🚀 Déploiement et Scalabilité

### Architecture de déploiement

```
                    ┌─────────────┐
                    │   CDN       │
                    │ (Cloudflare)│
                    └──────┬──────┘
                           │
                    ┌──────▼──────┐
                    │ Load        │
                    │ Balancer    │
                    │  (Nginx)    │
                    └──────┬──────┘
                           │
            ┌──────────────┼──────────────┐
            │              │              │
    ┌───────▼──────┐ ┌─────▼─────┐ ┌─────▼─────┐
    │ API Gateway  │ │ API Gateway│ │ API Gateway│
    │  (Instance 1)│ │ (Instance 2)│ │ (Instance N)│
    └───────┬──────┘ └─────┬─────┘ └─────┬─────┘
            │              │              │
    ┌───────┴──────────────┴──────────────┴───────┐
    │                                              │
    │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
    │  │  User    │  │Gamification│ │  Actions │  │
    │  │ Service  │  │  Service   │  │  Service │  │
    │  └──────────┘  └──────────┘  └──────────┘  │
    │                                              │
    │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
    │  │  Share   │  │Notification│ │Analytics│  │
    │  │ Service  │  │  Service  │  │ Service │  │
    │  └──────────┘  └──────────┘  └──────────┘  │
    └──────────────────────────────────────────────┘
            │              │              │
    ┌───────┴──────────────┴──────────────┴───────┐
    │                                              │
    │  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
    │  │PostgreSQL│  │  Redis   │  │  RabbitMQ│  │
    │  │ (Primary)│  │ (Cache)  │  │  (Queue) │  │
    │  └──────────┘  └──────────┘  └──────────┘  │
    │                                              │
    │  ┌──────────┐  ┌──────────┐                 │
    │  │PostgreSQL│  │  S3/R2   │                 │
    │  │(Replica) │  │ (Storage)│                 │
    │  └──────────┘  └──────────┘                 │
    └──────────────────────────────────────────────┘
```

### Stratégies de scalabilité

1. **Horizontal Scaling**
   - Auto-scaling des services selon la charge
   - Load balancing avec Nginx
   - Multi-instances de chaque service

2. **Cache Strategy**
   - Redis pour cache fréquent
   - Cache des profils utilisateurs (TTL 5 min)
   - Cache des actions locales (TTL 1 min)
   - Cache des leaderboards (TTL 30 sec)

3. **Database Optimization**
   - Index sur colonnes fréquemment requêtées
   - Partitioning des tables volumineuses
   - Read replicas pour lectures
   - Connection pooling

4. **CDN**
   - Cloudflare pour assets statiques
   - Cache des images/vidéos
   - Compression Gzip/Brotli

---

## 🔐 Sécurité

### Authentification
- **JWT** avec refresh tokens
- **OAuth 2.0** pour intégrations
- **Rate limiting** par IP/user
- **CORS** configuré

### Données
- **Chiffrement** des données sensibles
- **HTTPS** obligatoire
- **Validation** des inputs
- **SQL Injection** protection (ORM)

### Monitoring
- **Logs** centralisés (ELK Stack)
- **Alertes** automatiques
- **Monitoring** temps réel (Prometheus)

---

## 📦 Structure de projet recommandée

```
backend/
├── api-gateway/
│   ├── src/
│   │   ├── main.ts
│   │   ├── gateway.module.ts
│   │   └── guards/
│   └── package.json
├── user-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── user.module.ts
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   └── entities/
│   └── package.json
├── gamification-service/
│   ├── src/
│   │   ├── main.ts
│   │   ├── gamification.module.ts
│   │   └── ...
│   └── package.json
├── local-actions-service/
│   └── ...
├── share-service/
│   └── ...
├── notification-service/
│   └── ...
├── analytics-service/
│   └── ...
├── docker-compose.yml
├── kubernetes/
│   ├── api-gateway-deployment.yaml
│   ├── user-service-deployment.yaml
│   └── ...
└── README.md
```

---

## 🎯 Recommandations finales

### Pour démarrer rapidement
1. **Phase 1** : Monolith avec NestJS
   - Tous les services dans un seul projet
   - Séparation par modules
   - Migration vers microservices plus tard

2. **Phase 2** : Microservices
   - Séparation des services critiques
   - API Gateway
   - Services indépendants

### Technologies prioritaires
- ✅ **NestJS** (framework robuste)
- ✅ **PostgreSQL** (fiabilité)
- ✅ **Redis** (performance)
- ✅ **Docker** (déploiement)
- ✅ **GraphQL** (flexibilité API)

### Performance cible
- **Latence API** : < 100ms (p95)
- **Throughput** : 10,000+ req/s
- **Uptime** : 99.9%
- **Database** : < 50ms query time

---

## 📚 Ressources

- [NestJS Documentation](https://docs.nestjs.com/)
- [PostgreSQL Performance](https://www.postgresql.org/docs/current/performance-tips.html)
- [Redis Best Practices](https://redis.io/docs/manual/patterns/)
- [Microservices Patterns](https://microservices.io/patterns/)

