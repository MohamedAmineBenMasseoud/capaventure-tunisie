<script>
import PackCard from '@/components/PackCard.vue'
import { cheminAsset } from '@/utils/assets'

export default {
  name: 'HomeView',
  components: {
    PackCard,
  },
  inheritAttrs: false,
  props: {
    agence: {
      type: String,
      required: true,
    },
    packs: {
      type: Array,
      required: true,
    },
    reviews: {
      type: Array,
      default() {
        return []
      },
    },
    inventaire: {
      type: Array,
      default() {
        return []
      },
    },
    abonneClub: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      rechercheMobile: '',
      categorieMobile: 'Tous',
      activiteMobile: '',
      promoMobile: false,
      facileMobile: false,
      longueDureeMobile: false,
      favoris: [],
      categoriesMobile: ['Tous', 'Montagne', 'Mer', 'Désert'],
      activitesRapides: [
        { id: 'randonnee', label: 'Randonnée', motCle: 'randonnée' },
        { id: 'kayak', label: 'Kayak', motCle: 'kayak' },
        { id: 'bivouac', label: 'Bivouac', motCle: 'bivouac' },
        { id: 'escalade', label: 'Escalade', motCle: 'escalade' },
        { id: 'paddle', label: 'Paddle', motCle: 'paddle' },
      ],
      avantages: [
        {
          id: 'securite',
          titre: 'Sécurité & certification',
          texte:
            'Équipements professionnels contrôlés avant chaque départ pour la montagne, le littoral et le Sahara.',
        },
        {
          id: 'fiabilite',
          titre: 'Fiabilité & sérénité',
          texte:
            'Caution offerte pour les membres du club et assurance casse en option pour partir l’esprit libre.',
        },
        {
          id: 'autonomie',
          titre: 'Autonomie sur mesure',
          texte:
            'Packs complets de 3 à 7 jours adaptés à votre niveau, de Djebel Chambi aux dunes de Douz.',
        },
      ],
    }
  },
  computed: {
    nbPromos() {
      return this.packs.filter((p) => p.enPromotion).length
    },
    packsVedettes() {
      return this.packs.slice(0, 3)
    },
    packsMobiles() {
      const motCle = this.rechercheMobile.trim().toLowerCase()
      const actCle = this.activiteMobile.toLowerCase()

      return this.packs.filter((p) => {
        const textePack = (p.titre + ' ' + p.description).toLowerCase()
        const okCat = this.categorieMobile === 'Tous' || p.categorie === this.categorieMobile
        const okSearch = motCle === '' || textePack.includes(motCle)
        const okActivite = actCle === '' || textePack.includes(actCle)
        const okPromo = !this.promoMobile || p.enPromotion
        const okFacile = !this.facileMobile || p.niveau === 'Facile'
        const okDuree = !this.longueDureeMobile || p.duree.includes('7') || p.duree.includes('5')
        return okCat && okSearch && okActivite && okPromo && okFacile && okDuree
      })
    },
    materielApercu() {
      return (this.inventaire || []).slice(0, 3)
    },
    heroImageUrl() {
      return cheminAsset('images/hero_tunisie.jpg')
    },
  },
  methods: {
    imageParDefaut(event) {
      if (!event.target.src.includes('placeholder.svg')) {
        event.target.src = cheminAsset('images/placeholder.svg')
      }
    },
    placesTotalesPack(pack) {
      return pack.variantes.reduce((total, v) => total + v.places, 0)
    },
    notePack(packId) {
      const avis = (this.reviews || []).filter((r) => r.packId === packId)
      if (avis.length === 0) {
        return '5.0'
      }
      const somme = avis.reduce((total, r) => total + r.note, 0)
      return (somme / avis.length).toFixed(1)
    },
    basculerActivite(motCle) {
      this.activiteMobile = this.activiteMobile === motCle ? '' : motCle
    },
    basculerFavori(packId) {
      const idx = this.favoris.indexOf(packId)
      if (idx > -1) {
        this.favoris.splice(idx, 1)
      } else {
        this.favoris.push(packId)
      }
    },
    reinitialiserMobile() {
      this.rechercheMobile = ''
      this.categorieMobile = 'Tous'
      this.activiteMobile = ''
      this.promoMobile = false
      this.facileMobile = false
      this.longueDureeMobile = false
    },
  },
}
</script>

<template>
  <div class="vue-racine">
  <!-- =====================================================================
       VERSION MOBILE NATIVE (< 900 px) — inspirée du mockup CapAventure
       ===================================================================== -->
  <div class="accueil-mobile">
    <div class="mobile-hero-bandeau">
      <div class="mobile-hero-photo" aria-hidden="true">
        <img :src="heroImageUrl" alt="" width="1600" height="900" @error="imageParDefaut" />
      </div>

      <!-- Catégories en pilules défilantes -->
      <div class="mobile-cat-rangee" role="tablist" aria-label="Filtrer par catégorie">
        <button
          v-for="cat in categoriesMobile"
          :key="cat"
          type="button"
          class="mobile-cat-pill"
          :class="{ actif: categorieMobile === cat }"
          @click="categorieMobile = cat"
        >
          <svg v-if="cat === 'Tous'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 20h18L12 4 3 20z" />
            <path d="M12 12v8" />
          </svg>
          <svg v-else-if="cat === 'Montagne'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
          </svg>
          <svg v-else-if="cat === 'Mer'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
            <path d="M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
          </svg>
          <svg v-else width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="7" r="3" />
            <path d="M2 20c4-4 7-4 10-1 3-3 6-3 10 1" />
          </svg>
          <span>{{ cat }}</span>
        </button>
      </div>

      <!-- Barre de recherche pilule blanche -->
      <div class="mobile-recherche-pill">
        <svg class="recherche-icone" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          class="recherche-champ"
          v-model="rechercheMobile"
          placeholder="Rechercher un pack ou matériel..."
          aria-label="Rechercher un pack ou matériel"
        />
        <RouterLink to="/packs" class="mobile-filtre-btn" aria-label="Ouvrir tous les filtres">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="8" x2="20" y2="8" />
            <circle cx="9" cy="8" r="2" fill="currentColor" />
            <line x1="4" y1="16" x2="20" y2="16" />
            <circle cx="15" cy="16" r="2" fill="currentColor" />
          </svg>
        </RouterLink>
      </div>
    </div>

    <!-- 5 tuiles d'accès rapide -->
    <div class="mobile-activites-grille">
      <button
        v-for="act in activitesRapides"
        :key="act.id"
        type="button"
        class="mobile-activite-tuile"
        :class="{ actif: activiteMobile === act.motCle }"
        @click="basculerActivite(act.motCle)"
      >
        <span class="mobile-tuile-boite">
          <svg v-if="act.id === 'randonnee'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9 6V4.5a3 3 0 0 1 6 0V6" />
            <rect x="4" y="6" width="16" height="14" rx="4" />
            <path d="M8 11h8" />
            <path d="M9 15h6" />
          </svg>
          <svg v-else-if="act.id === 'kayak'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="3" y1="21" x2="21" y2="3" />
            <path d="M16 3l5 5-3.5 3.5-5-5L16 3z" />
            <path d="M3 16l3.5-3.5 5 5L8 21l-5-5z" />
          </svg>
          <svg v-else-if="act.id === 'bivouac'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M2 20h20L12 4 2 20z" />
            <path d="M9 20l3-6 3 6" />
          </svg>
          <svg v-else-if="act.id === 'escalade'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="4" y="3" width="9" height="15" rx="4.5" />
            <path d="M10 20l5-8.5 5 8.5H10z" />
          </svg>
          <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <ellipse cx="12" cy="12" rx="4.5" ry="9.5" />
            <line x1="12" y1="2.5" x2="12" y2="21.5" />
          </svg>
        </span>
        <span class="mobile-tuile-nom">{{ act.label }}</span>
      </button>
    </div>

    <!-- Micro-filtres défilants -->
    <div class="mobile-micro-rangee">
      <RouterLink to="/panier" class="micro-chip micro-club" :class="{ actif: abonneClub }">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z" />
        </svg>
        <span>{{ abonneClub ? 'Club actif' : 'Club -10 %' }}</span>
      </RouterLink>

      <button
        type="button"
        class="micro-chip micro-promo"
        :class="{ actif: promoMobile }"
        @click="promoMobile = !promoMobile"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
          <line x1="7" y1="7" x2="7.01" y2="7" />
        </svg>
        <span>Promos</span>
      </button>

      <button
        type="button"
        class="micro-chip micro-neutre"
        :class="{ actif: facileMobile }"
        @click="facileMobile = !facileMobile"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
        <span>Facile</span>
      </button>

      <button
        type="button"
        class="micro-chip micro-neutre"
        :class="{ actif: longueDureeMobile }"
        @click="longueDureeMobile = !longueDureeMobile"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <span>3 à 7 jours</span>
      </button>
    </div>

    <!-- Packs populaires : 2 cartes côte à côte façon vitrine mobile -->
    <section class="mobile-section">
      <div class="mobile-section-entete">
        <h2><strong>Packs</strong> <span class="titre-doux">populaires</span></h2>
        <RouterLink to="/packs" class="bouton-cercle-sm" aria-label="Voir tous les packs">→</RouterLink>
      </div>

      <div v-if="packsMobiles.length === 0" class="etat-vide">
        <p>Aucun pack trouvé pour ces filtres.</p>
        <button type="button" class="bouton bouton-pill" @click="reinitialiserMobile">Réinitialiser</button>
      </div>

      <div v-else class="mobile-packs-carrousel">
        <article v-for="pack in packsMobiles" :key="pack.id" class="mobile-pack-carte">
          <div class="mobile-pack-media">
            <RouterLink :to="{ name: 'pack', params: { id: pack.id } }" class="mobile-pack-media-lien">
              <img
                :src="pack.variantes[0].image"
                :alt="pack.titre"
                width="800"
                height="520"
                @error="imageParDefaut"
              />
            </RouterLink>
            <span v-if="pack.enPromotion" class="mobile-badge-promo">PROMO</span>
            <span v-else class="mobile-badge-cat">{{ pack.categorie }}</span>

            <button
              type="button"
              class="mobile-coeur-btn"
              :class="{ aime: favoris.includes(pack.id) }"
              :aria-pressed="favoris.includes(pack.id)"
              :aria-label="'Ajouter ' + pack.titre + ' aux favoris'"
              @click="basculerFavori(pack.id)"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" :fill="favoris.includes(pack.id) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          <RouterLink :to="{ name: 'pack', params: { id: pack.id } }" class="mobile-pack-infos">
            <h3>{{ pack.titre }}</h3>
            <span class="mobile-pack-tag">
              {{ abonneClub && pack.enPromotion ? 'Club : caution offerte' : 'Matériel certifié' }}
            </span>
            <p class="mobile-pack-stats">
              <strong>{{ pack.prixJour }} DT/j</strong> ·
              <span class="etoile" aria-hidden="true">★</span> {{ notePack(pack.id) }} ·
              {{ placesTotalesPack(pack) }} pl.
            </p>
          </RouterLink>
        </article>
      </div>
    </section>

    <!-- Aperçu section suivante : Explorer le matériel -->
    <section class="mobile-section">
      <div class="mobile-section-entete">
        <h2><strong>Explorer</strong> <span class="titre-doux">le matériel</span></h2>
        <RouterLink to="/materiel" class="bouton-cercle-sm" aria-label="Voir tout le matériel">→</RouterLink>
      </div>

      <div class="mobile-materiel-grille">
        <RouterLink v-for="item in materielApercu" :key="item.id" to="/materiel" class="mobile-materiel-carte">
          <div class="mobile-materiel-haut">
            <span class="badge badge-categorie">{{ item.prixJour }} DT/j</span>
            <span class="texte-petit" :class="item.stock === 0 ? 'rupture' : 'ok'">
              {{ item.stock === 0 ? 'Rupture' : item.stock + ' dispo' }}
            </span>
          </div>
          <h3>{{ item.equipement }}</h3>
        </RouterLink>
      </div>
    </section>
  </div>

  <!-- =====================================================================
       VERSION ORDINATEUR (>= 900 px) — Hero cinématique + Piliers + Packs
       ===================================================================== -->
  <div class="accueil-desktop">
    <section class="hero-cinema section" aria-label="Présentation CapAventure Tunisie">
      <img
        :src="heroImageUrl"
        alt="Randonneurs face aux montagnes et vallées de Tunisie au lever du soleil"
        class="hero-cinema-img"
        width="1600"
        height="900"
        @error="imageParDefaut"
      />
      <div class="hero-cinema-voile" aria-hidden="true"></div>

      <div class="hero-cinema-contenu">
        <div class="hero-cinema-bas">
          <span v-if="nbPromos > 0" class="hero-pill-verre">
            {{ nbPromos }} {{ nbPromos > 1 ? 'PACKS EN PROMO' : 'PACK EN PROMO' }}
          </span>
          <span v-else class="hero-pill-verre">LOCATION PLEIN AIR</span>

          <p class="hero-cinema-meta">MONTAGNE · MER · DÉSERT</p>
          <h1 class="hero-cinema-titre">{{ agence }}</h1>
          <p class="hero-cinema-texte">
            Matériel professionnel certifié pour vos expéditions en Tunisie : randonnées en Kroumirie,
            kayak sur le Cap Bon et bivouac sous les étoiles du Sahara.
          </p>
          <div class="hero-cinema-actions">
            <RouterLink to="/packs" class="bouton bouton-cinema-primaire">
              Découvrir les packs →
            </RouterLink>
            <RouterLink to="/materiel" class="bouton bouton-cinema-verre">
              Explorer le matériel
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-piliers">
      <div class="piliers-entete">
        <div>
          <h2>Pourquoi choisir {{ agence }}&nbsp;?</h2>
          <p class="texte-doux">
            Notre approche place la sécurité, la fiabilité du matériel et l'autonomie au centre de chaque expédition.
          </p>
        </div>
        <RouterLink to="/packs" class="bouton bouton-secondaire bouton-pill piliers-cta-desktop">
          Voir le catalogue →
        </RouterLink>
      </div>

      <div class="grille-piliers">
        <article v-for="avantage in avantages" :key="avantage.id" class="carte pilier-carte">
          <div class="pilier-icone" aria-hidden="true">
            <svg v-if="avantage.id === 'securite'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            <svg v-else-if="avantage.id === 'fiabilite'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="6" />
              <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
            </svg>
            <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
          </div>
          <div class="pilier-texte">
            <h3>{{ avantage.titre }}</h3>
            <p class="texte-doux">{{ avantage.texte }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="entete-avec-action section-entete">
        <div>
          <h2>Packs populaires</h2>
          <p class="texte-doux">Nos sélections les plus demandées cette saison</p>
        </div>
        <RouterLink to="/packs" class="bouton bouton-secondaire bouton-pill">
          Voir tous les packs →
        </RouterLink>
      </div>

      <div class="grille">
        <PackCard v-for="pack in packsVedettes" :key="pack.id" :pack="pack" :reviews="reviews" />
      </div>
    </section>
  </div>
  </div>
</template>
