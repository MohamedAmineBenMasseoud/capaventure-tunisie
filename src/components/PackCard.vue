<script>
export default {
  name: 'PackCard',
  props: {
    pack: {
      type: Object,
      required: true,
    },
  },
  computed: {
    placesTotales() {
      return this.pack.variantes.reduce((total, v) => total + v.places, 0)
    },
  },
}
</script>

<template>
  <article class="carte pack-card" :class="{ complet: placesTotales === 0 }">
    <img :src="pack.variantes[0].image" :alt="pack.titre" />
    <span v-if="pack.enPromotion" class="promo-badge">PROMO</span>
    <h3>{{ pack.titre }}</h3>
    <p>{{ pack.description }}</p>

    <p v-if="placesTotales > 10" class="ok">Places disponibles : {{ placesTotales }}</p>
    <p v-else-if="placesTotales > 0" class="warn">Dernières places : {{ placesTotales }}</p>
    <p v-else class="rupture">Complet</p>

    <RouterLink :to="{ name: 'pack', params: { id: pack.id } }" class="bouton">Voir le pack</RouterLink>
  </article>
</template>
