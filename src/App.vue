<script>
export default {
  name: 'App',
  data() {
    return {
      menuOuvert: false,
      agence: 'CapAventure Tunisie',
      client: 'Sami',
      abonneClub: true,
      tarifJournalierBase: 75,
      panier: [],
      reservations: [],
      reviews: [
        {
          packId: 1,
          nom: 'Amine Ben Salah',
          note: 5,
          avis: 'Matériel impeccable pour notre trek de 4 jours à Djebel Chambi. Tente ultralégère et très facile à monter.',
        },
        {
          packId: 2,
          nom: 'Nour Trabelsi',
          note: 5,
          avis: 'Super sortie en kayak au Cap Bon, les sacs étanches et les gilets étaient comme neufs.',
        },
        {
          packId: 3,
          nom: 'Youssef Gharbi',
          note: 4,
          avis: 'Bivouac inoubliable à Douz. Le sac de couchage tient vraiment chaud pendant la nuit fraîche du désert.',
        },
        {
          packId: 4,
          nom: 'Mehdi Khelifi',
          note: 5,
          avis: 'Baudriers et longes de via ferrata impeccables pour notre sortie au Djebel Zaghouan.',
        },
        {
          packId: 5,
          nom: 'Ines Mansouri',
          note: 5,
          avis: 'Super week-end sous les chênes-lièges à Aïn Draham, tente spacieuse et réchaud très pratique.',
        },
        {
          packId: 6,
          nom: 'Sarra Jaziri',
          note: 4,
          avis: 'Planche de paddle stable et facile à gonfler sur la plage à Djerba, kit snorkeling complet.',
        },
      ],
      reglesSecurite: [
        'Contrôle obligatoire des mousquetons avant le départ',
        "Pièce d'identité et caution requises",
        'Restitution du matériel propre et inspecté',
      ],
      packs: [
        {
          id: 1,
          titre: 'Pack Expédition Haute Randonnée',
          categorie: 'Montagne',
          prixJour: 85,
          prixOriginal: 105,
          niveau: 'Difficile',
          duree: '3 à 7 jours',
          description: 'Matériel professionnel certifié pour traversées et expéditions de 3 à 7 jours.',
          lienGuide: 'https://example.com/guides/haute-randonnee',
          enPromotion: true,
          equipements: [
            'Tente ultralégère 2P',
            'Matelas thermique R-value 4.5',
            'Kit secours & balise GPS',
          ],
          tailles: ['40 Litres (Court séjour)', '60 Litres (Standard)', '80 Litres (Grande autonomie)'],
          variantes: [
            { id: 7001, nom: 'Alpin (Montagne)', couleur: '#0284c7', image: '/images/pack_alpin.jpg', places: 14 },
            { id: 7002, nom: 'Désert (Sahara)', couleur: '#d97706', image: '/images/pack_trek.jpg', places: 0 },
            { id: 7003, nom: 'Bivouac Forestier', couleur: '#16a34a', image: '/images/pack_bivouac.jpg', places: 4 },
          ],
        },
        {
          id: 2,
          titre: 'Pack Kayak & Mer',
          categorie: 'Mer',
          prixJour: 65,
          niveau: 'Moyen',
          duree: '1 à 3 jours',
          description: 'Tout le nécessaire pour explorer les côtes et les lagons en kayak.',
          lienGuide: 'https://example.com/guides/kayak',
          enPromotion: false,
          equipements: ['Kayak 2 places', 'Gilets de sauvetage', 'Sac étanche 30 L'],
          tailles: ['Taille S', 'Taille M', 'Taille L'],
          variantes: [
            { id: 8001, nom: 'Côtier', couleur: '#0891b2', image: '/images/kayak_cotier.jpg', places: 12 },
            { id: 8002, nom: 'Lagon', couleur: '#7c3aed', image: '/images/kayak_lagon.jpg', places: 3 },
          ],
        },
        {
          id: 3,
          titre: 'Pack Désert & Étoiles',
          categorie: 'Désert',
          prixJour: 75,
          prixOriginal: 95,
          niveau: 'Moyen',
          duree: '2 à 5 jours',
          description: 'Bivouac sous les étoiles dans le Sahara tunisien.',
          lienGuide: 'https://example.com/guides/desert',
          enPromotion: true,
          equipements: ['Tente touareg', 'Sac de couchage -5°C', 'Lampe frontale'],
          tailles: ['Taille unique'],
          variantes: [
            { id: 9001, nom: 'Dunes', couleur: '#ca8a04', image: '/images/desert_dunes.jpg', places: 6 },
            { id: 9002, nom: 'Oasis', couleur: '#15803d', image: '/images/desert_oasis.jpg', places: 0 },
          ],
        },
        {
          id: 4,
          titre: 'Pack Escalade & Via Ferrata Zaghouan',
          categorie: 'Montagne',
          prixJour: 70,
          niveau: 'Difficile',
          duree: '1 à 2 jours',
          description: 'Équipement certifié UIAA pour les falaises du Djebel Zaghouan et les voies équipées.',
          lienGuide: 'https://example.com/guides/escalade',
          enPromotion: false,
          equipements: [
            'Baudrier réglable confortable',
            'Casque ventilé norme EN 12492',
            'Longe double avec absorbeur',
            '2 mousquetons à vis',
          ],
          tailles: ['Taille S/M', 'Taille L/XL'],
          variantes: [
            { id: 4001, nom: 'Falaise Zaghouan', couleur: '#64748b', image: '/images/pack_escalade.jpg', places: 8 },
            { id: 4002, nom: 'Grande Voie', couleur: '#b34720', image: '/images/pack_trek.jpg', places: 5 },
          ],
        },
        {
          id: 5,
          titre: 'Pack Bivouac Forêt de Kroumirie',
          categorie: 'Montagne',
          prixJour: 55,
          prixOriginal: 70,
          niveau: 'Facile',
          duree: '2 à 4 jours',
          description: "Kit complet pour un week-end nature dans les forêts de chênes-lièges d'Aïn Draham.",
          lienGuide: 'https://example.com/guides/bivouac-kroumirie',
          enPromotion: true,
          equipements: [
            'Tente 3 saisons 2 places',
            'Sac de couchage confort 5°C',
            'Matelas autogonflant',
            'Réchaud compact et popote',
          ],
          tailles: ['2 personnes', '3 personnes'],
          variantes: [
            { id: 5001, nom: 'Aïn Draham', couleur: '#15803d', image: '/images/pack_kroumirie.jpg', places: 9 },
            { id: 5002, nom: 'Parc El Feija', couleur: '#ca8a04', image: '/images/pack_bivouac.jpg', places: 4 },
          ],
        },
        {
          id: 6,
          titre: 'Pack Paddle & Snorkeling Djerba',
          categorie: 'Mer',
          prixJour: 50,
          niveau: 'Facile',
          duree: '1 à 3 jours',
          description: 'Explorez les eaux calmes de Djerba et les criques de Tabarka en toute autonomie.',
          lienGuide: 'https://example.com/guides/paddle',
          enPromotion: false,
          equipements: [
            "Planche SUP gonflable 10'6",
            'Pagaie réglable en aluminium',
            'Leash et pompe double action',
            'Kit masque et tuba panoramique',
          ],
          tailles: ["Standard (jusqu'à 90 kg)", "XL (jusqu'à 120 kg)"],
          variantes: [
            { id: 6001, nom: 'Lagon Djerba', couleur: '#0284c7', image: '/images/pack_paddle.jpg', places: 7 },
            { id: 6002, nom: 'Côte Tabarka', couleur: '#0891b2', image: '/images/kayak_cotier.jpg', places: 3 },
          ],
        },
      ],
      inventaire: [
        { id: 101, equipement: 'Tente 4 Saisons Dôme', prixJour: 40, stock: 6 },
        { id: 102, equipement: 'Kit Harnais & Baudrier', prixJour: 25, stock: 2 },
        { id: 103, equipement: 'Réchaud Bivouac Gaz', prixJour: 15, stock: 0 },
        { id: 104, equipement: 'Sac à dos Trek 60 L étanche', prixJour: 18, stock: 8 },
        { id: 105, equipement: 'Bâtons de randonnée carbone (paire)', prixJour: 10, stock: 12 },
        { id: 106, equipement: 'Sac de couchage -5°C Grand Froid', prixJour: 22, stock: 5 },
        { id: 107, equipement: 'Glacière rigide 35 L bivouac', prixJour: 14, stock: 4 },
        { id: 108, equipement: 'Lampe frontale rechargeable 600 lm', prixJour: 8, stock: 10 },
      ],
    }
  },
  methods: {
    ajouterAuPanier(id) {
      // Vérifie que la quantité dans le panier ne dépasse pas les places disponibles
      let placesMax = 0
      for (const pack of this.packs) {
        const variante = pack.variantes.find((v) => v.id === id)
        if (variante) {
          placesMax = variante.places
          break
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
      // Déduit les places réservées des variantes correspondantes
      for (const ligne of reservation.lignes) {
        for (const pack of this.packs) {
          const variante = pack.variantes.find((v) => v.id === ligne.id)
          if (variante) {
            variante.places = Math.max(0, variante.places - ligne.quantite)
            break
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
      // Restitue les places lors de l'annulation
      for (const ligne of reservation.lignes) {
        for (const pack of this.packs) {
          const variante = pack.variantes.find((v) => v.id === ligne.id)
          if (variante) {
            variante.places += ligne.quantite
            break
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
  },
  computed: {
    anneeCourante() {
      return new Date().getFullYear()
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
  },
  // Écoute la touche Échap pour fermer le menu mobile
  mounted() {
    window.addEventListener('keydown', this.gererToucheEchap)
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
          <img src="/logo.png" alt="CapAventure Tunisie" class="logo-site" width="110" height="70" />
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
      <RouterLink to="/mes-reservations">
        Réservations<span v-if="reservations.length > 0"> ({{ reservations.length }})</span>
      </RouterLink>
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
          <RouterLink to="/mes-reservations" class="menu-lien-secondaire">
            <span>Mes réservations</span>
            <span class="badge badge-categorie">{{ reservations.length }}</span>
          </RouterLink>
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
          <li><RouterLink to="/mes-reservations">Mes réservations</RouterLink></li>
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
