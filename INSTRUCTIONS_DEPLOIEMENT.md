# 🚀 Instructions de déploiement Netlify - CORRECTION 404

## ⚠️ Problème actuel
L'URL `https://victoire-election.netlify.app/pwa/dashboard` retourne une erreur 404.

## ✅ Solution

### Étape 1 : Vérifier les fichiers

Assurez-vous que ces fichiers existent :

**À la racine du projet** (pas dans dist/) :
- ✅ `netlify.toml` (configuration Netlify)

**Dans `public/`** :
- ✅ `_redirects` (sera copié dans dist/ lors du build)

**Dans `dist/`** (après build) :
- ✅ `_redirects` (doit être présent)
- ✅ `index.html`
- ✅ `manifest.webmanifest`

### Étape 2 : Rebuild (si pas déjà fait)
```bash
cd "D:\autre entreprise\election\election\sitvicv3"
npm run build
```

### Étape 3 : Redéployer sur Netlify

**⚠️ IMPORTANT : Déployez le dossier `dist` uniquement !**

#### Méthode 1 : Drag & Drop (Recommandé)
1. Ouvrez https://app.netlify.com
2. Connectez-vous à votre compte
3. Trouvez votre site "victoire-election"
4. **Glissez-déposez le dossier `dist`** dans la zone de déploiement
5. Attendez la fin du déploiement

#### Méthode 2 : Via Netlify Dashboard
1. Allez dans **Deploys**
2. Cliquez sur **Trigger deploy** → **Deploy site**
3. Sélectionnez le dossier **`dist`**
4. Cliquez sur **Deploy site**

### Étape 4 : Vider le cache Netlify

1. Dans Netlify, allez dans **Deploys**
2. Cliquez sur **Trigger deploy** → **Clear cache and deploy site**
3. Sélectionnez le dossier **`dist`**
4. Cliquez sur **Deploy site**

### Étape 5 : Vérifier les redirections

Après déploiement, testez dans votre navigateur :

1. `https://victoire-election.netlify.app/` → Doit charger
2. `https://victoire-election.netlify.app/pwa` → Doit rediriger vers `/pwa/dashboard`
3. `https://victoire-election.netlify.app/pwa/dashboard` → **Doit afficher le dashboard PWA**

## 🔍 Vérification dans Netlify

### Vérifier que `_redirects` est détecté

1. Allez dans **Site settings** → **Build & deploy** → **Post processing**
2. Vous devriez voir les redirections listées

### Vérifier les logs

1. Allez dans **Deploys**
2. Cliquez sur le dernier déploiement
3. Vérifiez les logs pour voir si `_redirects` est mentionné

## 📝 Contenu du fichier `dist/_redirects`

Le fichier doit contenir exactement :
```
/pwa    /pwa/dashboard    301
/pwa/*    /index.html   200
/*    /index.html   200
```

## ⚠️ Erreurs courantes

### ❌ Erreur : Déployer le dossier racine au lieu de `dist`
**Solution** : Déployez uniquement le dossier `dist/`

### ❌ Erreur : `netlify.toml` dans `dist/`
**Solution** : Le fichier `netlify.toml` doit être à la racine, pas dans `dist/`

### ❌ Erreur : Fichier `_redirects` manquant dans `dist/`
**Solution** : Vérifiez que `public/_redirects` existe et rebuild

## ✅ Après correction

Une fois redéployé correctement :
- ✅ Toutes les routes fonctionneront
- ✅ `/pwa/dashboard` s'affichera correctement
- ✅ L'app installée démarrera sur `/pwa/dashboard`

## 🎯 Résumé rapide

1. **Build** : `npm run build` ✅ (déjà fait)
2. **Déployer** : Glissez-déposez le dossier **`dist`** sur Netlify
3. **Vider cache** : Clear cache and deploy
4. **Tester** : `https://victoire-election.netlify.app/pwa/dashboard`

