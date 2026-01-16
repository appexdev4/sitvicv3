import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'robots.txt', '_redirects', '*.png', '*.jpg', '*.svg'],
      manifest: {
        name: 'Application Citoyenne - Campagne DSN',
        short_name: 'App Citoyenne',
        description: 'L\'outil numérique qui permet à chaque Congolais de s\'informer, de s\'engager et d\'agir concrètement pour l\'avenir du pays.',
        theme_color: '#009543',
        background_color: '#FFFFFF',
        display: 'standalone',
        display_override: ['standalone', 'fullscreen', 'minimal-ui'],
        scope: '/',
        start_url: '/pwa/dashboard', // L'app démarre directement sur la PWA
        orientation: 'portrait-primary',
        prefer_related_applications: false, // Force l'installation PWA au lieu d'une app native
        categories: ['politics', 'social', 'news'],
        icons: [
          {
            src: '/Assets/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/Assets/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/Assets/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/Assets/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ],
        shortcuts: [
          {
            name: 'Dashboard',
            short_name: 'Accueil',
            description: 'Accéder au tableau de bord',
            url: '/pwa/dashboard',
            icons: [{ src: '/Assets/icon-96x96.png', sizes: '96x96' }]
          },
          {
            name: 'Engagement',
            short_name: 'Agir',
            description: 'Choisir votre rôle et agir',
            url: '/pwa/engagement',
            icons: [{ src: '/Assets/icon-96x96.png', sizes: '96x96' }]
          },
          {
            name: 'Actions Locales',
            short_name: 'Actions',
            description: 'Voir les actions près de chez vous',
            url: '/pwa/actions-locales',
            icons: [{ src: '/Assets/icon-96x96.png', sizes: '96x96' }]
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,svg,webp}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5 MB au lieu de 2 MB par défaut
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 an
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 an
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /^https:\/\/images\.unsplash\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'unsplash-images-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 jours
              },
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 30 // 30 jours
              }
            }
          }
        ]
      },
      devOptions: {
        enabled: true, // Active la PWA en mode développement pour tester sur Android
        type: 'module'
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: true,
    port: 3000,
    open: true,
    // HTTPS est requis pour l'installation PWA sur Android
    // Pour le développement local, utilisez un tunnel HTTPS (ngrok) ou servez en production
    // https: true nécessite un certificat - utilisez plutôt un tunnel ou servez en production avec HTTPS
  },
})

