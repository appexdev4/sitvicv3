# 🔧 Correction : L'app ne démarre pas sur /pwa/dashboard sur Netlify

## 🐛 Problème identifié

Après déploiement sur Netlify, l'app installée ne démarre pas sur `/pwa/dashboard` malgré le `start_url` configuré.

## ✅ Solutions appliquées

### 1. Fichier `netlify.toml` créé
Configuration Netlify pour :
- ✅ Redirections SPA (React Router)
- ✅ Headers corrects pour PWA
- ✅ Redirection `/pwa` → `/pwa/dashboard`

### 2. Fichier `public/_redirects` créé
Redirections Netlify pour que toutes les routes fonctionnent.

### 3. Redirection automatique dans `App.tsx`
Détection du mode PWA standalone et redirection automatique vers `/pwa/dashboard`.

## 🚀 Actions à faire

### 1. Rebuild le projet
```bash
npm run build
```

### 2. Redéployer sur Netlify
- Soit via drag & drop du dossier `dist`
- Soit via `netlify deploy --prod`

### 3. Vérifier la configuration Netlify
Dans le dashboard Netlify :
- **Build command** : `npm run build`
- **Publish directory** : `dist`

### 4. Vider le cache
Après redéploiement :
1. Désinstaller l'ancienne version de l'app sur Android
2. Vider le cache du navigateur
3. Réinstaller l'app depuis le site Netlify

## 🔍 Vérification

Après redéploiement, vérifiez :

1. **Le manifest** : `https://votre-site.netlify.app/manifest.webmanifest`
   - Vérifiez que `start_url` est bien `/pwa/dashboard`

2. **Les redirections** :
   - `https://votre-site.netlify.app/pwa` doit rediriger vers `/pwa/dashboard`
   - `https://votre-site.netlify.app/` doit charger l'app React

3. **Installation** :
   - Installez l'app depuis le site Netlify
   - L'app doit s'ouvrir directement sur `/pwa/dashboard`

## 📝 Fichiers modifiés/créés

- ✅ `netlify.toml` - Configuration Netlify
- ✅ `public/_redirects` - Redirections Netlify
- ✅ `src/App.tsx` - Redirection automatique PWA
- ✅ `vite.config.ts` - `start_url: '/pwa/dashboard'` (déjà fait)

## ⚠️ Important

**Le fichier `_redirects` doit être dans `public/`** pour être copié dans `dist/` lors du build.

Après le build, vérifiez que `dist/_redirects` existe bien !

