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
  <section class="section">
    <div class="section-entete entete-avec-action">
      <div>
        <h2>Nos packs d'aventure</h2>
        <p class="texte-doux">{{ packsFiltres.length }} {{ packsFiltres.length > 1 ? 'packs disponibles' : 'pack disponible' }}</p>
      </div>
    </div>

    <div class="filtres-modernes">
      <div class="recherche-pill">
        <svg class="recherche-icone" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          class="recherche-champ"
          v-model="recherche"
          placeholder="Rechercher un pack (ex: Kayak, Désert, Zaghouan)..."
          aria-label="Rechercher un pack"
        />
      </div>

      <div class="chips-filtres">
        <button
          type="button"
          class="chip-filtre"
          :class="{ actif: !seulementPromo }"
          @click="seulementPromo = false"
        >
          Tous les packs
        </button>
        <button
          type="button"
          class="chip-filtre"
          :class="{ actif: seulementPromo }"
          @click="seulementPromo = !seulementPromo"
        >
          Promotions uniquement
        </button>
      </div>
    </div>

    <p v-if="packsFiltres.length === 0" class="etat-vide">Aucun pack ne correspond à votre recherche</p>
    <div v-else class="grille">
      <PackCard v-for="pack in packsFiltres" :key="pack.id" :pack="pack" />
    </div>
  </section>
</template>
