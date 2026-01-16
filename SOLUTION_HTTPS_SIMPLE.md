# ✅ Solution HTTPS Simple (Sans ngrok)

## 🎯 Le problème
Chrome Android nécessite **HTTPS** pour installer une PWA comme vraie application. En HTTP, Chrome ne propose qu'un raccourci.

## 🚀 Solution la plus simple : localtunnel (npm)

### Étape 1 : Installer localtunnel
```bash
npm install -g localtunnel
```

### Étape 2 : Démarrer votre serveur
```bash
npm run dev
```

### Étape 3 : Dans un autre terminal, créer le tunnel
```bash
lt --port 3000
```

### Étape 4 : Utiliser l'URL HTTPS fournie
- localtunnel vous donnera une URL comme : `https://abc123.loca.lt`
- **Accédez à cette URL depuis votre téléphone Android**
- L'installation PWA fonctionnera maintenant ! ✅

## 🔄 Alternative : Utiliser le build en production

Si vous ne voulez pas installer de tunnel :

1. **Build le projet** :
   ```bash
   npm run build
   ```

2. **Déployer sur Vercel (gratuit, HTTPS automatique)** :
   ```bash
   npm install -g vercel
   vercel
   ```

3. **Ou déployer sur Netlify** :
   - Allez sur https://app.netlify.com
   - Glissez-déposez le dossier `dist`
   - HTTPS automatique ! ✅

## ⚡ Solution la plus rapide

**Installer localtunnel et l'utiliser** :
```bash
npm install -g localtunnel
npm run dev
# Dans un autre terminal :
lt --port 3000
```

C'est tout ! Utilisez l'URL HTTPS fournie sur votre téléphone.

