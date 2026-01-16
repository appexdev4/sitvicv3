# 🚀 Configuration Cloudflare Tunnel (Solution la plus fiable)

## 📥 Étape 1 : Télécharger cloudflared

1. **Allez sur** : https://github.com/cloudflare/cloudflared/releases/latest
2. **Téléchargez** : `cloudflared-windows-amd64.exe`
3. **Renommez** le fichier en `cloudflared.exe`
4. **Placez-le** dans : `D:\autre entreprise\election\election\sitvicv3\`

## 🎯 Étape 2 : Utiliser le tunnel

### Terminal 1 : Démarrer votre serveur
```bash
cd "D:\autre entreprise\election\election\sitvicv3"
npm run dev
```

### Terminal 2 : Créer le tunnel HTTPS
```bash
cd "D:\autre entreprise\election\election\sitvicv3"
.\cloudflared.exe tunnel --url http://localhost:3000
```

## ✅ Résultat

Vous obtiendrez une URL HTTPS comme :
```
https://abc123.trycloudflare.com
```

**Utilisez cette URL sur votre téléphone Android** - L'installation PWA fonctionnera ! ✅

## 🔄 Alternative rapide : Utiliser un service en ligne

Si vous ne voulez pas télécharger cloudflared, vous pouvez utiliser :

**https://localhost.run** (Service en ligne gratuit)
1. Allez sur https://localhost.run
2. Entrez le port : `3000`
3. Cliquez sur "Get URL"
4. Utilisez l'URL HTTPS fournie

