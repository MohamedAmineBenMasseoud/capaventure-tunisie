import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // Remonte automatiquement en haut de la page à chaque changement de route
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Accueil' },
    },
    {
      path: '/packs',
      name: 'packs',
      component: () => import('../views/PacksView.vue'),
      meta: { title: 'Nos packs' },
    },
    {
      path: '/packs/:id',
      name: 'pack',
      component: () => import('../views/PackDetailView.vue'),
      props: true,
      meta: { title: 'Détail du pack' },
    },
    {
      path: '/panier',
      name: 'panier',
      component: () => import('../views/CartView.vue'),
      meta: { title: 'Mon panier' },
    },
    {
      path: '/reservation',
      name: 'reservation',
      component: () => import('../views/ReservationView.vue'),
      meta: { title: 'Finaliser la réservation' },
    },
    {
      path: '/confirmation/:reference',
      name: 'confirmation',
      component: () => import('../views/ConfirmationView.vue'),
      props: true,
      meta: { title: 'Confirmation' },
    },
    {
      path: '/mes-reservations',
      name: 'mes-reservations',
      component: () => import('../views/ReservationsView.vue'),
      meta: { title: 'Mes réservations' },
    },
    {
      path: '/avis',
      name: 'avis',
      component: () => import('../views/ReviewsView.vue'),
      meta: { title: 'Avis des clients' },
    },
    {
      path: '/materiel',
      name: 'materiel',
      component: () => import('../views/InventoryView.vue'),
      meta: { title: "Catalogue d'équipement" },
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
      meta: { title: 'Contact' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: 'Page introuvable' },
    },
  ],
})

// Met à jour le titre de l'onglet du navigateur après chaque navigation
router.afterEach((to) => {
  const titre = to.meta && to.meta.title ? to.meta.title : 'Location plein air'
  document.title = titre + ' | CapAventure Tunisie'
})

export default router
