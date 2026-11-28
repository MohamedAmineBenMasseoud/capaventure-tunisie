<script>
import PackCard from '@/components/PackCard.vue'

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
  },
  data() {
    return {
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
  },
  methods: {
    imageParDefaut(event) {
      if (!event.target.src.includes('placeholder.svg')) {
        event.target.src = '/images/placeholder.svg'
      }
    },
  },
}
</script>

<template>
  <section class="hero-cinema section" aria-label="Présentation CapAventure Tunisie">
    <img
      src="/images/hero_tunisie.jpg"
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

    <RouterLink to="/packs" class="bouton bouton-secondaire bouton-pill piliers-cta-mobile">
      Voir le catalogue →
    </RouterLink>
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

    <div class="grille grille-carrousel-mobile">
      <PackCard v-for="pack in packsVedettes" :key="pack.id" :pack="pack" :reviews="reviews" />
    </div>
  </section>
</template>
