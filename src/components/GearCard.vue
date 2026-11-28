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
  <div class="carte gear-card">
    <h3>{{ article.equipement }}</h3>
    <p>{{ article.prixJour }} DT/jour</p>
    <p v-if="article.stock === 0" class="rupture">Rupture temporaire</p>
    <p v-else>{{ article.stock }} en stock</p>
    <div class="actions">
      <button class="petit" @click="decreaseStock" :disabled="article.stock === 0">-</button>
      <button class="petit" @click="increaseStock">+</button>
      <button class="petit danger" @click="removeItem">Supprimer</button>
    </div>
  </div>
</template>
