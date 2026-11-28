<script>
import { charger, effacerPrefixe, sauvegarder } from '@/utils/stockage'
import { creerAvisInitiaux, creerInventaireInitial, creerPacksInitiaux } from '@/data/donneesDemo'
import { cheminAsset } from '@/utils/assets'

export default {
  name: 'App',
  data() {
    return {
      menuOuvert: false,
      donneesChargees: false,
      demandeConfirmationReset: false,
      agence: 'CapAventure Tunisie',
      client: 'Sami',
      abonneClub: true,
      tarifJournalierBase: 75,
      panier: [],
      reservations: [],
      reviews: creerAvisInitiaux(),
      reglesSecurite: [
        'Contrôle obligatoire des mousquetons avant le départ',
        "Pièce d'identité et caution requises",
        'Restitution du matériel propre et inspecté',
      ],
      packs: creerPacksInitiaux(),
      inventaire: creerInventaireInitial(),
    }
  },
  methods: {
    ajouterAuPanier(id) {
      // Vérifie les places disponibles (pack variante ou article de matériel)
      let placesMax = 0
      for (const pack of this.packs) {
        const variante = pack.variantes.find((v) => v.id === id)
        if (variante) {
          placesMax = variante.places
          break
        }
      }
      if (placesMax === 0) {
        const article = this.inventaire.find((a) => a.id === id)
        if (article) {
          placesMax = article.stock
        }
      }
      const dejaDansPanier = this.panier.filter((itemId) => itemId === id).length
      if (dejaDansPanier < placesMax) {
        this.panier.push(id)
      }
    },
    retirerDuPanier(id) {
      const index = this.panier.indexOf(id)
      if (index > -1) {
        this.panier.splice(index, 1)
      }
    },
    basculerMembre() {
      this.abonneClub = !this.abonneClub
    },
    creerReservation(reservation) {
      this.reservations.unshift(reservation)
      // Déduit les places réservées des variantes et du matériel individuel
      for (const ligne of reservation.lignes) {
        let trouve = false
        for (const pack of this.packs) {
          const variante = pack.variantes.find((v) => v.id === ligne.id)
          if (variante) {
            variante.places = Math.max(0, variante.places - ligne.quantite)
            trouve = true
            break
          }
        }
        if (!trouve) {
          const article = this.inventaire.find((a) => a.id === ligne.id)
          if (article) {
            article.stock = Math.max(0, article.stock - ligne.quantite)
          }
        }
      }
      this.panier = []
    },
    annulerReservation(reference) {
      const reservation = this.reservations.find((r) => r.reference === reference)
      if (!reservation || reservation.statut === 'Annulée') {
        return
      }
      reservation.statut = 'Annulée'
      // Restitue les places et stocks lors de l'annulation
      for (const ligne of reservation.lignes) {
        let trouve = false
        for (const pack of this.packs) {
          const variante = pack.variantes.find((v) => v.id === ligne.id)
          if (variante) {
            variante.places += ligne.quantite
            trouve = true
            break
          }
        }
        if (!trouve) {
          const article = this.inventaire.find((a) => a.id === ligne.id)
          if (article) {
            article.stock += ligne.quantite
          }
        }
      }
    },
    ajouterAvis(review) {
      this.reviews.push(review)
    },
    augmenterStock(id) {
      const article = this.inventaire.find((a) => a.id === id)
      if (article) {
        article.stock += 1
      }
    },
    diminuerStock(id) {
      const article = this.inventaire.find((a) => a.id === id)
      if (article && article.stock > 0) {
        article.stock -= 1
      }
    },
    supprimerItem(id) {
      const index = this.inventaire.findIndex((a) => a.id === id)
      if (index > -1) {
        this.inventaire.splice(index, 1)
      }
    },
    gererToucheEchap(event) {
      if (event.key === 'Escape' && this.menuOuvert) {
        this.menuOuvert = false
      }
    },
    reinitialiserDemo() {
      // Suspend temporairement la sauvegarde automatique pendant la remise à zéro
      this.donneesChargees = false
      effacerPrefixe('capaventure:')
      this.panier = []
      this.reservations = []
      this.abonneClub = true
      this.reviews = creerAvisInitiaux()
      this.packs = creerPacksInitiaux()
      this.inventaire = creerInventaireInitial()
      this.demandeConfirmationReset = false
      this.$nextTick(() => {
        this.donneesChargees = true
      })
    },
  },
  computed: {
    anneeCourante() {
      return new Date().getFullYear()
    },
    logoUrl() {
      return cheminAsset('logo.png')
    },
  },
  watch: {
    // Ferme automatiquement le menu mobile lors d'un changement de page
    $route() {
      this.menuOuvert = false
    },
    // Empêche le défilement de la page derrière le menu mobile ouvert
    menuOuvert(ouvert) {
      document.body.style.overflow = ouvert ? 'hidden' : ''
    },
    // Sauvegarde automatique dans localStorage à chaque modification (après chargement initial)
    panier: {
      deep: true,
      handler(valeur) {
        if (this.donneesChargees) {
          sauvegarder('capaventure:panier', valeur)
        }
      },
    },
    reviews: {
      deep: true,
      handler(valeur) {
        if (this.donneesChargees) {
          sauvegarder('capaventure:reviews', valeur)
        }
      },
    },
    reservations: {
      deep: true,
      handler(valeur) {
        if (this.donneesChargees) {
          sauvegarder('capaventure:reservations', valeur)
        }
      },
    },
    abonneClub(valeur) {
      if (this.donneesChargees) {
        sauvegarder('capaventure:abonneClub', valeur)
      }
    },
    packs: {
      deep: true,
      handler(listePacks) {
        if (!this.donneesChargees) {
          return
        }
        const places = {}
        for (const pack of listePacks) {
          for (const v of pack.variantes) {
            places[v.id] = v.places
          }
        }
        sauvegarder('capaventure:places', places)
      },
    },
    inventaire: {
      deep: true,
      handler(listeInventaire) {
        if (this.donneesChargees) {
          sauvegarder('capaventure:inventaire', listeInventaire)
        }
      },
    },
  },
  // Charge les données sauvegardées depuis localStorage puis active la sauvegarde auto
  mounted() {
    window.addEventListener('keydown', this.gererToucheEchap)

    const panierSauve = charger('capaventure:panier', null)
    if (Array.isArray(panierSauve)) {
      this.panier = panierSauve
    }

    const avisSauves = charger('capaventure:reviews', null)
    if (Array.isArray(avisSauves)) {
      this.reviews = avisSauves.map((r) => ({
        packId: r.packId || 1,
        nom: r.nom || 'Client',
        note: Number(r.note) || 5,
        avis: r.avis || '',
      }))
    }

    const reservationsSauvees = charger('capaventure:reservations', null)
    if (Array.isArray(reservationsSauvees)) {
      this.reservations = reservationsSauvees.map((res) => ({
        ...res,
        statut: res.statut || 'Confirmée',
        lignes: Array.isArray(res.lignes) ? res.lignes : [],
      }))
    }

    const clubSauve = charger('capaventure:abonneClub', null)
    if (typeof clubSauve === 'boolean') {
      this.abonneClub = clubSauve
    }

    const placesSauvees = charger('capaventure:places', null)
    if (placesSauvees && typeof placesSauvees === 'object') {
      for (const pack of this.packs) {
        for (const v of pack.variantes) {
          if (typeof placesSauvees[v.id] === 'number') {
            v.places = placesSauvees[v.id]
          }
        }
      }
    }

    const inventaireSauve = charger('capaventure:inventaire', null)
    if (Array.isArray(inventaireSauve)) {
      this.inventaire = inventaireSauve.map((item) => ({
        id: item.id,
        equipement: item.equipement || 'Équipement',
        prixJour: Number(item.prixJour) || 0,
        stock: Number(item.stock) || 0,
      }))
    }

    this.$nextTick(() => {
      this.donneesChargees = true
    })
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.gererToucheEchap)
    document.body.style.overflow = ''
  },
}
</script>

<template>
  <a href="#contenu-principal" class="lien-evitement">Aller au contenu</a>

  <header class="site-header">
    <div class="header-barre">
      <div class="marque">
        <RouterLink to="/" class="marque-lien" aria-label="Accueil CapAventure Tunisie">
          <img :src="logoUrl" alt="CapAventure Tunisie" class="logo-site" width="110" height="70" />
        </RouterLink>
      </div>

      <div class="header-mobile-actions">
        <button
          type="button"
          class="bouton-profil-mobile"
          :class="{ actif: abonneClub }"
          :aria-pressed="abonneClub"
          :aria-label="abonneClub ? 'Membre du club actif (cliquer pour basculer)' : 'Activer Espace Club'"
          @click="abonneClub = !abonneClub"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span v-if="abonneClub" class="point-club-actif" aria-hidden="true"></span>
        </button>

        <button
          v-if="menuOuvert"
          type="button"
          class="bouton-burger"
          :aria-expanded="menuOuvert"
          aria-controls="menu-mobile-secondaire"
          aria-label="Fermer le menu"
          @click="menuOuvert = false"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Navigation horizontale sur ordinateur (>= 900 px) -->
    <nav class="nav-desktop" aria-label="Navigation principale">
      <RouterLink to="/">Accueil</RouterLink>
      <RouterLink to="/packs">Packs</RouterLink>
      <RouterLink to="/materiel">Matériel</RouterLink>
      <RouterLink to="/avis">Avis ({{ reviews.length }})</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
    </nav>

    <div class="header-actions-desktop">
      <button
        type="button"
        class="bouton-club-desktop"
        :class="{ actif: abonneClub }"
        :aria-pressed="abonneClub"
        @click="abonneClub = !abonneClub"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
        <span>{{ abonneClub ? 'Club actif' : 'Espace Club' }}</span>
      </button>

      <RouterLink to="/panier" class="panier-desktop-badge" aria-label="Voir le panier">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        <span>Panier ({{ panier.length }})</span>
      </RouterLink>
    </div>
  </header>

  <!-- Menu secondaire en superposition sur mobile (< 900 px) -->
  <Transition name="overlay-menu">
    <div v-if="menuOuvert" class="menu-mobile-fond" @click.self="menuOuvert = false">
      <nav id="menu-mobile-secondaire" class="menu-mobile-panneau" aria-label="Menu secondaire">
        <div class="menu-groupe">
          <p class="menu-groupe-titre">Informations</p>
          <RouterLink to="/avis" class="menu-lien-secondaire">
            <span>Avis clients</span>
            <span class="badge badge-categorie">{{ reviews.length }}</span>
          </RouterLink>
          <RouterLink to="/contact" class="menu-lien-secondaire">
            <span>Contacter l'agence</span>
            <span aria-hidden="true">→</span>
          </RouterLink>
        </div>

        <div class="carte-club-promo" :class="{ actif: abonneClub }">
          <p class="club-promo-surtitre">
            {{ abonneClub ? 'Membre du club actif' : 'Club CapAventure' }}
          </p>
          <p class="club-promo-titre">L'aventure est meilleure ensemble.</p>
          <p class="club-promo-texte">
            Rejoignez le club CapAventure et profitez de la caution offerte et de privilèges exclusifs.
          </p>
          <div class="club-promo-actions">
            <RouterLink v-if="abonneClub" to="/panier" class="bouton bouton-pill">
              Voir mes avantages
            </RouterLink>
            <button
              v-else
              type="button"
              class="bouton bouton-pill bouton-accent"
              @click="abonneClub = true"
            >
              Rejoindre le club →
            </button>
            <button
              v-if="abonneClub"
              type="button"
              class="club-quitter-lien"
              @click="abonneClub = false"
            >
              Quitter le club
            </button>
          </div>
        </div>
      </nav>
    </div>
  </Transition>

  <main id="contenu-principal">
    <!-- Transition en fondu entre les pages tout en conservant les props et événements -->
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component
          :is="Component"
          :agence="agence"
          :packs="packs"
          :panier="panier"
          :reservations="reservations"
          :reviews="reviews"
          :inventaire="inventaire"
          :abonne-club="abonneClub"
          :tarif-journalier-base="tarifJournalierBase"
          :regles-securite="reglesSecurite"
          @reserve-pack="ajouterAuPanier"
          @cancel-pack="retirerDuPanier"
          @toggle-membre="basculerMembre"
          @create-reservation="creerReservation"
          @cancel-reservation="annulerReservation"
          @add-review="ajouterAvis"
          @increase-stock="augmenterStock"
          @decrease-stock="diminuerStock"
          @remove-item="supprimerItem"
        />
      </Transition>
    </RouterView>
  </main>

  <footer class="site-footer">
    <div class="footer-grille">
      <div class="footer-colonne">
        <h2 class="footer-titre">{{ agence }}</h2>
        <p class="footer-texte">
          Location de matériel certifié de plein air pour vos expéditions en montagne, sur le littoral et dans le Sahara tunisien.
        </p>
      </div>

      <div class="footer-colonne">
        <h2 class="footer-titre">Liens rapides</h2>
        <ul class="footer-liens">
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <li><RouterLink to="/packs">Packs d'aventure</RouterLink></li>
          <li><RouterLink to="/materiel">Catalogue matériel</RouterLink></li>
          <li><RouterLink to="/panier">Mon panier</RouterLink></li>
          <li><RouterLink to="/avis">Avis des clients</RouterLink></li>
        </ul>
      </div>

      <div class="footer-colonne">
        <h2 class="footer-titre">Contact</h2>
        <ul class="footer-infos">
          <li>14 Av. Habib Bourguiba, 1001 Tunis &amp; Djerba</li>
          <li>Tél. : +216 71 234 567</li>
          <li>E-mail : bonjour@capaventure.tn</li>
          <li>Lun – Sam : 08h00 – 19h00</li>
        </ul>
      </div>

      <div class="footer-colonne">
        <h2 class="footer-titre">Réseaux sociaux</h2>
        <p class="footer-texte">Suivez nos prochaines sorties et conseils bivouac en Tunisie.</p>
        <div class="footer-reseaux">
          <a href="#reseaux" class="footer-social-btn" aria-label="CapAventure sur Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
          <a href="#reseaux" class="footer-social-btn" aria-label="CapAventure sur Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a href="#reseaux" class="footer-social-btn" aria-label="CapAventure sur YouTube">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
            </svg>
          </a>
        </div>
      </div>
    </div>

    <div class="footer-copyright">
      <p>© {{ anneeCourante }} {{ agence }} — Tous droits réservés.</p>

      <div class="footer-reset-zone">
        <button
          v-if="!demandeConfirmationReset"
          type="button"
          class="footer-reset-lien"
          @click="demandeConfirmationReset = true"
        >
          Réinitialiser les données de démo
        </button>

        <div v-else class="footer-reset-confirmation">
          <span>Effacer les modifications locales ?</span>
          <button type="button" class="footer-reset-confirmer" @click="reinitialiserDemo">
            Oui, réinitialiser
          </button>
          <button type="button" class="footer-reset-lien" @click="demandeConfirmationReset = false">
            Annuler
          </button>
        </div>
      </div>
    </div>
  </footer>

  <!-- Dégradé crème doux derrière le dock flottant mobile -->
  <div v-show="!menuOuvert" class="bottom-dock-backdrop" aria-hidden="true"></div>

  <!-- Barre de navigation flottante divisée sur téléphone (< 900 px) -->
  <nav v-show="!menuOuvert" class="dock-split-mobile" aria-label="Navigation rapide mobile">
    <div class="dock-capsule">
      <RouterLink to="/" class="dock-pill-item" aria-label="Accueil">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
        <span class="dock-pill-label">Accueil</span>
      </RouterLink>

      <RouterLink to="/packs" class="dock-pill-item" aria-label="Packs">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        </svg>
        <span class="dock-pill-label">Packs</span>
      </RouterLink>

      <RouterLink to="/materiel" class="dock-pill-item" aria-label="Matériel">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
        <span class="dock-pill-label">Matériel</span>
      </RouterLink>

      <button
        type="button"
        class="dock-pill-item"
        :aria-expanded="menuOuvert"
        aria-controls="menu-mobile-secondaire"
        aria-label="Ouvrir le menu"
        @click="menuOuvert = !menuOuvert"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>
    </div>

    <RouterLink to="/panier" class="dock-fab-panier" aria-label="Voir le panier">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <span v-if="panier.length > 0" class="dock-fab-badge">{{ panier.length }}</span>
    </RouterLink>
  </nav>
</template>
