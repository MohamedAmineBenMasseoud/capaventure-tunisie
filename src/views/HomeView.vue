<script>
export default {
  name: 'HomeView',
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
        'Matériel professionnel certifié',
        'Caution offerte pour les membres du club',
        'Assurance casse en option',
        'Packs de 3 à 7 jours pour la montagne, la mer et le désert',
      ],
    }
  },
  computed: {
    nbPromos() {
      return this.packs.filter((p) => p.enPromotion).length
    },
  },
}
</script>

<template>
  <section class="hero section">
    <h2>Louez votre matériel d'aventure en Tunisie</h2>
    <p>{{ agence }} vous équipe pour la montagne, la mer et le désert.</p>
    <div class="hero-actions">
      <RouterLink to="/packs" class="bouton bouton-accent">Découvrir les packs</RouterLink>
      <span v-if="nbPromos > 0" class="badge badge-promo">
        {{ nbPromos }} {{ nbPromos > 1 ? 'packs' : 'pack' }} en promotion
      </span>
    </div>
  </section>

  <section class="section">
    <div class="section-entete">
      <h2>Pourquoi nous choisir ?</h2>
    </div>
    <ul class="avantages">
      <li v-for="avantage in avantages" :key="avantage">{{ avantage }}</li>
    </ul>
  </section>
</template>
