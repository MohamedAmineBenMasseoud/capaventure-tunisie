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
  },
  data() {
    return {
      avantages: [
        {
          numero: '01',
          titre: 'Matériel certifié',
          texte:
            'Équipements professionnels contrôlés avant chaque départ pour la montagne, le littoral et le Sahara.',
        },
        {
          numero: '02',
          titre: 'Avantages club & sérénité',
          texte:
            'Caution offerte pour les membres du club et assurance casse en option pour partir l’esprit libre.',
        },
        {
          numero: '03',
          titre: 'Formules sur mesure',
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
  <section class="hero-editorial section">
    <p class="hero-surtitre">Équipement plein air en Tunisie</p>
    <h1 class="hero-titre">L'aventure équipée au cœur des paysages de Tunisie.</h1>
    <p class="hero-sous-titre">
      {{ agence }} vous fournit du matériel certifié pour explorer les crêtes montagneuses, les côtes
      méditerranéennes et les dunes du Sahara en toute autonomie.
    </p>
    <div class="hero-editorial-actions">
      <RouterLink to="/packs" class="bouton bouton-accent">Découvrir nos packs</RouterLink>
      <span v-if="nbPromos > 0" class="badge badge-promo">
        {{ nbPromos }} {{ nbPromos > 1 ? 'packs' : 'pack' }} en promotion
      </span>
    </div>
  </section>

  <section class="banniere-panoramique section" aria-label="Paysages de Tunisie">
    <img
      src="/images/hero_tunisie.jpg"
      alt="Randonneurs face aux montagnes et vallées de Tunisie au lever du soleil"
      width="1600"
      height="900"
      @error="imageParDefaut"
    />
  </section>

  <section class="section section-piliers">
    <div class="piliers-entete">
      <h2>Pourquoi choisir {{ agence }} ?</h2>
      <p class="texte-doux">
        Notre approche place la sécurité, la fiabilité du matériel et l'autonomie au centre de chaque expédition.
      </p>
    </div>

    <div class="grille-piliers">
      <article v-for="avantage in avantages" :key="avantage.numero" class="carte pilier-carte">
        <span class="pilier-numero">{{ avantage.numero }}</span>
        <h3>{{ avantage.titre }}</h3>
        <p class="texte-doux">{{ avantage.texte }}</p>
      </article>
    </div>
  </section>

  <section class="section">
    <div class="entete-avec-action section-entete">
      <div>
        <h2>Packs populaires</h2>
        <p class="texte-doux">Nos sélections les plus demandées cette saison</p>
      </div>
      <RouterLink to="/packs" class="bouton-cercle" aria-label="Voir tous les packs">→</RouterLink>
    </div>

    <div class="grille">
      <PackCard v-for="pack in packsVedettes" :key="pack.id" :pack="pack" />
    </div>
  </section>
</template>
