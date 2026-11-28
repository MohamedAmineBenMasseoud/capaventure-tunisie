<script>
import GearCard from '@/components/GearCard.vue'

export default {
  name: 'InventoryView',
  components: {
    GearCard,
  },
  inheritAttrs: false,
  props: {
    inventaire: {
      type: Array,
      required: true,
    },
  },
  emits: ['increase-stock', 'decrease-stock', 'remove-item'],
  computed: {
    valeurTotale() {
      return this.inventaire.reduce((total, a) => total + a.prixJour * a.stock, 0)
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete">
      <h2>Catalogue d'équipement ({{ inventaire.length }})</h2>
    </div>

    <p v-if="inventaire.length === 0" class="etat-vide">Aucun équipement disponible dans le catalogue</p>
    <div v-else class="grille">
      <GearCard
        v-for="article in inventaire"
        :key="article.id"
        :article="article"
        @increase-stock="$emit('increase-stock', $event)"
        @decrease-stock="$emit('decrease-stock', $event)"
        @remove-item="$emit('remove-item', $event)"
      />
    </div>

    <div class="carte" style="margin-top: 1.5rem">
      <p class="montant">Valeur totale de l'inventaire : {{ valeurTotale }} DT</p>
    </div>
  </section>
</template>
