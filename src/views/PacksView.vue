<script>
import PackCard from '@/components/PackCard.vue'

export default {
  name: 'PacksView',
  components: {
    PackCard,
  },
  inheritAttrs: false,
  props: {
    packs: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      recherche: '',
      seulementPromo: false,
    }
  },
  computed: {
    packsFiltres() {
      const motCle = this.recherche.trim().toLowerCase()
      return this.packs.filter((p) => {
        const correspond = p.titre.toLowerCase().includes(motCle)
        return correspond && (!this.seulementPromo || p.enPromotion)
      })
    },
  },
}
</script>

<template>
  <section>
    <h2>Nos packs ({{ packsFiltres.length }})</h2>

    <div class="filtres">
      <input type="text" v-model="recherche" placeholder="Rechercher un pack..." />
      <label class="inline">
        <input type="checkbox" v-model="seulementPromo" />
        Promotions seulement
      </label>
    </div>

    <p v-if="packsFiltres.length === 0" class="vide">Aucun pack ne correspond à votre recherche</p>
    <div v-else class="grille">
      <PackCard v-for="pack in packsFiltres" :key="pack.id" :pack="pack" />
    </div>
  </section>
</template>
