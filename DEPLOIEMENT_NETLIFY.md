# 🚀 Guide de déploiement Netlify - Correction 404

## ✅ Corrections appliquées

### 1. Fichier `netlify.toml` à la racine
Configuration complète avec redirections SPA.

### 2. Fichier `public/_redirects` 
Redirections Netlify (copié automatiquement dans `dist/`).

### 3. Redirection automatique dans `App.tsx`
Détection du mode PWA et redirection vers `/pwa/dashboard`.

## 📋 Étapes de déploiement

### Étape 1 : Build
```bash
npm run build
```

### Étape 2 : Vérifier les fichiers
Assurez-vous que ces fichiers existent dans `dist/` :
- ✅ `dist/_redirects` (doit contenir les redirections)
- ✅ `dist/index.html`
- ✅ `dist/manifest.webmanifest`

### Étape 3 : Déployer sur Netlify

#### Option A : Drag & Drop
1. Allez sur https://app.netlify.com
2. Glissez-déposez le dossier **`dist`** (pas le dossier racine !)
3. Attendez la fin du déploiement

#### Option B : Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Étape 4 : Vérifier la configuration Netlify

Dans le dashboard Netlify :
1. Allez dans **Site settings** → **Build & deploy**
2. Vérifiez :
   - **Build command** : `npm run build` (ou laissez vide si vous déployez `dist`)
   - **Publish directory** : `dist` (ou laissez vide si vous déployez `dist` directement)

### Étape 5 : Vérifier les redirections

Après déploiement, testez :
- ✅ `https://victoire-election.netlify.app/` → Doit charger l'app React
- ✅ `https://victoire-election.netlify.app/pwa` → Doit rediriger vers `/pwa/dashboard`
- ✅ `https://victoire-election.netlify.app/pwa/dashboard` → Doit afficher le dashboard PWA

## 🔍 Si ça ne fonctionne toujours pas

### Vérifier le fichier `_redirects` dans Netlify

1. Allez sur https://app.netlify.com
2. Sélectionnez votre site
3. Allez dans **Site settings** → **Build & deploy** → **Post processing**
4. Vérifiez que les redirections sont bien appliquées

### Vérifier dans les logs Netlify

1. Allez dans **Deploys**
2. Cliquez sur le dernier déploiement
3. Vérifiez les logs pour voir si `_redirects` est détecté

### Forcer un nouveau déploiement

1. Dans Netlify, allez dans **Deploys**
2. Cliquez sur **Trigger deploy** → **Clear cache and deploy site**

## 📝 Contenu du fichier `_redirects`

Le fichier `dist/_redirects` doit contenir :
```
/pwa    /pwa/dashboard    301
/pwa/*    /index.html   200
/*    /index.html   200
```

## ⚠️ Important

- **Déployez le dossier `dist`**, pas le dossier racine du projet
- Le fichier `netlify.toml` doit être à la **racine du projet** (pas dans `dist`)
- Le fichier `_redirects` sera automatiquement copié de `public/` vers `dist/` lors du build

## ✅ Après déploiement

1. Testez l'URL : `https://victoire-election.netlify.app/pwa/dashboard`
2. Si ça fonctionne, installez l'app sur Android
3. L'app devrait s'ouvrir directement sur `/pwa/dashboard` ✅

