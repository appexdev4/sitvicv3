# 🔧 Solution : Erreur 404 sur Netlify pour /pwa/dashboard

## ✅ Fichiers créés/corrigés

1. **`netlify.toml`** (à la racine du projet) - Configuration Netlify
2. **`public/_redirects`** - Redirections Netlify (copié dans `dist/`)
3. **`src/App.tsx`** - Redirection automatique en mode PWA

## 🚀 Actions immédiates

### 1. Rebuild (déjà fait ✅)
```bash
npm run build
```

### 2. Redéployer sur Netlify

**IMPORTANT : Déployez le dossier `dist`**, pas le dossier racine !

#### Option A : Drag & Drop (Recommandé)
1. Allez sur https://app.netlify.com
2. **Glissez-déposez le dossier `dist`** (pas le dossier racine !)
3. Attendez la fin du déploiement

#### Option B : Netlify CLI
```bash
netlify deploy --prod --dir=dist
```

### 3. Vérifier dans Netlify Dashboard

1. Allez dans **Site settings** → **Build & deploy** → **Post processing**
2. Vérifiez que les redirections sont listées :
   - `/pwa` → `/pwa/dashboard` (301)
   - `/pwa/*` → `/index.html` (200)
   - `/*` → `/index.html` (200)

### 4. Forcer un nouveau déploiement avec cache vidé

1. Dans Netlify, allez dans **Deploys**
2. Cliquez sur **Trigger deploy** → **Clear cache and deploy site**
3. Sélectionnez le dossier `dist` et déployez

## 🔍 Vérification après déploiement

Testez ces URLs dans votre navigateur :

1. ✅ `https://victoire-election.netlify.app/` 
   - Doit charger l'app React (page d'accueil du site)

2. ✅ `https://victoire-election.netlify.app/pwa`
   - Doit rediriger vers `/pwa/dashboard`

3. ✅ `https://victoire-election.netlify.app/pwa/dashboard`
   - **Doit afficher le dashboard PWA** (PWAAppBar + PWATabBar)

## ⚠️ Si ça ne fonctionne toujours pas

### Vérifier le fichier `_redirects` dans Netlify

1. Allez sur https://app.netlify.com
2. Sélectionnez votre site
3. Allez dans **Site settings** → **Build & deploy** → **Post processing**
4. Vérifiez que le fichier `_redirects` est bien détecté

### Vérifier les logs de déploiement

1. Allez dans **Deploys**
2. Cliquez sur le dernier déploiement
3. Vérifiez les logs pour voir si `_redirects` est mentionné

### Alternative : Utiliser uniquement `netlify.toml`

Si `_redirects` ne fonctionne pas, Netlify utilisera automatiquement `netlify.toml` qui est à la racine du projet.

**Le fichier `netlify.toml` doit être à la racine**, pas dans `dist/` !

## 📝 Contenu attendu

### Fichier `dist/_redirects` doit contenir :
```
/pwa    /pwa/dashboard    301
/pwa/*    /index.html   200
/*    /index.html   200
```

### Fichier `netlify.toml` (à la racine) doit contenir :
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/pwa"
  to = "/pwa/dashboard"
  status = 301
  force = true

[[redirects]]
  from = "/pwa/*"
  to = "/index.html"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## ✅ Après correction

Une fois redéployé avec les bons fichiers :
- ✅ `https://victoire-election.netlify.app/pwa/dashboard` fonctionnera
- ✅ L'app installée s'ouvrira directement sur `/pwa/dashboard`
- ✅ Toutes les routes PWA fonctionneront

