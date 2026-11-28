import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/packs',
      name: 'packs',
      component: () => import('../views/PacksView.vue'),
    },
    {
      path: '/packs/:id',
      name: 'pack',
      component: () => import('../views/PackDetailView.vue'),
      props: true,
    },
    {
      path: '/panier',
      name: 'panier',
      component: () => import('../views/CartView.vue'),
    },
    {
      path: '/reservation',
      name: 'reservation',
      component: () => import('../views/ReservationView.vue'),
    },
    {
      path: '/confirmation/:reference',
      name: 'confirmation',
      component: () => import('../views/ConfirmationView.vue'),
      props: true,
    },
    {
      path: '/mes-reservations',
      name: 'mes-reservations',
      component: () => import('../views/ReservationsView.vue'),
    },
    {
      path: '/avis',
      name: 'avis',
      component: () => import('../views/ReviewsView.vue'),
    },
    {
      path: '/materiel',
      name: 'materiel',
      component: () => import('../views/InventoryView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

export default router
