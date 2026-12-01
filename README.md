# CapAventure Tunisie

Application web front-end de location de matériel de plein air et de packs d'expédition en Tunisie (montagne, mer et Sahara), développée avec **Vue 3 (Options API)**, **Vue Router** et **Vite**.

**Démo en ligne :** https://mohamedaminebenmasseoud.github.io/capaventure-tunisie/

---

## Fonctionnalités principales

- **Accueil adaptatif (`/`)** : interface desktop avec bandeau hero, piliers de confiance et packs populaires ; interface mobile façon application avec recherche rapide, tuiles d'activités, carrousel de packs, favoris locaux et barre de navigation flottante.
- **Catalogue des packs (`/packs`)** : 6 packs d'aventure (Montagne, Mer, Désert) filtrables par mot-clé, catégorie, tarif maximum par jour, promotions et tri multi-critères.
- **Détail d'un pack (`/packs/:id`)** : sélection de variante (miniatures et pastilles couleur), choix de taille obligatoire, calcul de caution membre/standard, onglets (*Description*, *Équipements*, *Avis*) et packs similaires.
- **Catalogue matériel (`/materiel`)** : 8 équipements individuels avec suivi de stock en direct (`En stock`, `Stock faible`, `Rupture temporaire`), ajustement des quantités (`−` / `+`), ajout au panier et indicateurs d'inventaire.
- **Panier & Devis détaillé (`/panier`)** : gestion des quantités, calcul de la durée selon les dates, options carte membre (`-10 %` + caution offerte) et assurance casse (`+15 %`), tableau récapitulatif avec TVA (`19 %`).
- **Réservation & Reçu imprimable (`/reservation`, `/confirmation/:reference`)** : formulaire validé au `blur`, génération de référence (`CAP-1001+`), mise à jour automatique des places/stocks et reçu optimisé pour l'impression (`window.print()`).
- **Avis clients (`/avis`)** : moyenne globale, répartition par étoiles (5★ à 1★), filtrage par note et formulaire interactif d'ajout d'avis.
- **Contact (`/contact`)** : formulaire avec validation au `blur`, confirmation simulée et coordonnées de l'agence.
- **Persistance locale** : sauvegarde automatique dans `localStorage` (`capaventure:*`) avec bouton de réinitialisation des données de démo dans le pied de page.

---

## Stack technique

- **Vue 3** (`^3.5.42`) — Options API uniquement (`data`, `computed`, `methods`, `watch`, `props`, `emits`)
- **Vue Router** (`^5.3.1`) — Mode hash (`createWebHashHistory`) et chargement différé (*lazy loading*) des vues
- **Vite** (`^8.2.2`) & `@vitejs/plugin-vue` (`^6.0.8`)
- **CSS3 personnalisé** (`src/assets/main.css`) avec variables CSS et design responsive mobile-first
- **GitHub Actions + GitHub Pages** (`.github/workflows/deploy.yml`)

---

## Structure du projet

```text
├── .github/workflows/deploy.yml   # Build et déploiement automatique sur GitHub Pages
├── public/                        # Logo (logo.png) et photos des packs (images/)
├── index.html                     # Point d'entrée HTML unique (#app)
├── vite.config.js                 # Configuration Vite (base /capaventure-tunisie/, alias @)
└── src/
    ├── main.js                    # Initialisation Vue + Vue Router + CSS global
    ├── App.vue                    # État partagé, persistance localStorage, header/footer/dock
    ├── router/index.js            # Définition des 10 routes et titre dynamique
    ├── data/donneesDemo.js        # Données initiales (packs, matériel, avis)
    ├── utils/
    │   ├── assets.js              # Résolution des chemins d'assets (cheminAsset)
    │   └── stockage.js            # Utilitaires localStorage sécurisés (try/catch)
    ├── components/                # GearCard, PackCard, PackFeatures, ReviewForm, ReviewList
    ├── views/                     # Home, Packs, PackDetail, Inventory, Cart, Reservation,
    │                              # Confirmation, Reviews, Contact, NotFound
    └── assets/main.css            # Feuille de style globale
```

---

## Installation et lancement en local

**Prérequis :** Node.js `^22.18.0` ou `>=24.12.0`

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Générer le build de production (dossier dist/)
npm run build

# Prévisualiser le build de production en local
npm run preview
```
