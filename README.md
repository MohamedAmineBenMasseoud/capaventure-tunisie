# CapAventure Tunisie

Application web **Vue 3 + Vite** de location de packs d'expédition et de matériel certifié de plein air en Tunisie (montagne, mer et désert).

**Démo en ligne :** [mohamedaminebenmasseoud.github.io/capaventure-tunisie](https://mohamedaminebenmasseoud.github.io/capaventure-tunisie/)

## Fonctionnalités principales

- **Accueil adaptatif (Desktop & Mobile)** : bannière héro, tuiles d'accès rapide par activité, carrousel de packs populaires et barre de navigation flottante sur mobile.
- **Catalogue des packs (`#/packs`)** : recherche en temps réel, filtrage par environnement (*Montagne*, *Mer*, *Désert*), filtre promotions, tri par tarif/pertinence et affichage des places disponibles.
- **Détail d'un pack (`#/packs/:id`)** : sélection de variante, choix de taille obligatoire, guide d'utilisation, onglets (*Description*, *Équipements*, *Avis*) et packs similaires.
- **Catalogue d'équipement (`#/materiel`)** : inventaire individuel avec suivi du stock (*En stock*, *Stock faible*, *Rupture temporaire*), ajustement du stock en démo et ajout au panier.
- **Panier & Devis détaillé (`#/panier`)** : sélection des dates de location, calcul automatique de la durée, options *Carte membre CapAventure* (`-10 %` et caution offerte) et *Assurance casse (`+15 %`)*, calcul TTC/TVA (`19 %`) en dinars tunisiens (`DT`).
- **Réservation & Confirmation (`#/reservation`, `#/confirmation/:reference`)** : finalisation de la réservation avec référence générée.
- **Avis clients (`#/avis`)** : répartition des notes, filtrage par étoiles et formulaire de publication d'avis.
- **Contact (`#/contact`)** : informations de contact (Tunis & Djerba) et prise de contact.

## Pile technique

- **Framework :** Vue `^3.5.42`
- **Routage :** Vue Router `^5.3.1` (`createWebHashHistory` pour compatibilité GitHub Pages)
- **Outil de build :** Vite `^8.2.2` + `@vitejs/plugin-vue` `^6.0.8`
- **Runtime :** Node.js `^22.18.0 || >=24.12.0`

## Installation et démarrage

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Générer le build de production (base '/capaventure-tunisie/')
npm run build

# Prévisualiser le build en local
npm run preview
```

## Routes de l'application

| Route | Vue | Description |
| :--- | :--- | :--- |
| `#/` | `HomeView` | Page d'accueil |
| `#/packs` | `PacksView` | Catalogue des packs d'aventure |
| `#/packs/:id` | `PackDetailView` | Fiche détaillée d'un pack |
| `#/materiel` | `InventoryView` | Catalogue d'équipement individuel |
| `#/panier` | `CartView` | Panier et devis détaillé |
| `#/reservation` | `ReservationView` | Finalisation de réservation |
| `#/confirmation/:reference` | `ConfirmationView` | Page de confirmation |
| `#/avis` | `ReviewsView` | Avis et notes des clients |
| `#/contact` | `ContactView` | Page de contact |

## Déploiement (GitHub Pages)

Le fichier `vite.config.js` configure automatiquement `base: '/capaventure-tunisie/'` lors de `npm run build`, et le routeur utilise le mode hash (`#/`) pour éviter les erreurs `404` au rechargement sur GitHub Pages.

## Auteur

**Mohamed Amine Ben Masseoud** — [GitHub](https://github.com/mohamedaminebenmasseoud) · [Portfolio](https://mohamedaminebenmasseoud.github.io/BMS-Creations/)
