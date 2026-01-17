# Guide d'Installation de la PWA sur Téléphone

## 📱 Installation sur Android

### Méthode 1 : Invite automatique du navigateur
1. Ouvrez l'application dans Chrome ou Edge sur Android
2. Une bannière "Ajouter à l'écran d'accueil" apparaîtra automatiquement
3. Appuyez sur "Ajouter" ou "Installer"
4. L'application sera installée sur votre écran d'accueil

### Méthode 2 : Menu du navigateur
1. Ouvrez l'application dans Chrome ou Edge
2. Appuyez sur le menu (⋮) en haut à droite
3. Sélectionnez "Ajouter à l'écran d'accueil" ou "Installer l'application"
4. Confirmez l'installation
5. L'icône apparaîtra sur votre écran d'accueil

### Méthode 3 : Via le bouton d'installation dans l'app
1. Si un bouton "Installer l'application" apparaît dans l'interface
2. Cliquez dessus
3. Suivez les instructions à l'écran

## 🍎 Installation sur iOS (iPhone/iPad)

### Safari (méthode recommandée)
1. Ouvrez l'application dans Safari (pas dans Chrome)
2. Appuyez sur le bouton "Partager" (carré avec flèche vers le haut)
3. Faites défiler et sélectionnez "Sur l'écran d'accueil"
4. Personnalisez le nom si vous le souhaitez
5. Appuyez sur "Ajouter"
6. L'icône apparaîtra sur votre écran d'accueil

### Chrome sur iOS
1. Ouvrez l'application dans Chrome
2. Appuyez sur le menu (⋮)
3. Sélectionnez "Ajouter à l'écran d'accueil"
4. Confirmez l'installation

## ⚙️ Prérequis pour l'installation

Pour que l'application soit installable, elle doit :
- ✅ Être servie en HTTPS (ou localhost pour le développement)
- ✅ Avoir un manifest.json valide
- ✅ Avoir un service worker enregistré
- ✅ Être visitée au moins une fois

## 🔧 Vérification de l'installation

Une fois installée, vous pouvez :
- Lancer l'application depuis l'écran d'accueil
- L'utiliser hors ligne (si le service worker est configuré)
- Recevoir des notifications push (si activées)

## 🐛 Dépannage

### L'option d'installation n'apparaît pas
1. Vérifiez que vous êtes en HTTPS (ou localhost)
2. Videz le cache du navigateur
3. Réessayez après quelques secondes
4. Vérifiez que le manifest.json est accessible

### L'application ne se lance pas
1. Vérifiez que le service worker est bien enregistré
2. Videz le cache de l'application
3. Réinstallez l'application

## 📝 Notes importantes

- **Android** : Chrome et Edge supportent l'installation native
- **iOS** : Safari est recommandé pour une meilleure expérience
- **Hors ligne** : L'application fonctionnera hors ligne si le service worker est configuré
- **Mise à jour** : L'application se mettra à jour automatiquement

## 🚀 Pour tester en développement

1. Lancez le serveur de développement : `npm run dev`
2. Accédez à l'application via l'URL locale (ex: `http://localhost:5173`)
3. Sur mobile, utilisez l'IP locale de votre ordinateur (ex: `http://192.168.1.X:5173`)
4. Suivez les instructions d'installation ci-dessus

## 📱 Accès depuis un téléphone sur le même réseau

1. Trouvez l'IP locale de votre ordinateur :
   - Windows : `ipconfig` dans l'invite de commande
   - Mac/Linux : `ifconfig` dans le terminal
2. Sur votre téléphone, accédez à : `http://VOTRE_IP:5173`
3. Suivez les instructions d'installation

