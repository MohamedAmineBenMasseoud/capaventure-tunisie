<script>
export default {
  name: 'GearCard',
  props: {
    article: {
      type: Object,
      required: true,
    },
  },
  emits: ['increase-stock', 'decrease-stock', 'remove-item'],
  methods: {
    increaseStock() {
      this.$emit('increase-stock', this.article.id)
    },
    decreaseStock() {
      this.$emit('decrease-stock', this.article.id)
    },
    removeItem() {
      this.$emit('remove-item', this.article.id)
    },
  },
}
</script>

<template>
  <article class="carte gear-card">
    <div class="carte-corps">
      <h3>{{ article.equipement }}</h3>
      <p class="montant">{{ article.prixJour }} DT/jour</p>
      <p v-if="article.stock === 0" class="rupture">Rupture temporaire</p>
      <p v-else class="ok">{{ article.stock }} en stock</p>
    </div>

    <div class="carte-pied actions">
      <button class="petit" @click="decreaseStock" :disabled="article.stock === 0" aria-label="Diminuer le stock">
        -
      </button>
      <button class="petit" @click="increaseStock" aria-label="Augmenter le stock">+</button>
      <button class="petit danger" @click="removeItem">Supprimer</button>
    </div>
  </article>
</template>
