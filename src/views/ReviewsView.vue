<script>
import ReviewForm from '@/components/ReviewForm.vue'
import ReviewList from '@/components/ReviewList.vue'

export default {
  name: 'ReviewsView',
  components: {
    ReviewForm,
    ReviewList,
  },
  inheritAttrs: false,
  props: {
    reviews: {
      type: Array,
      required: true,
    },
    packs: {
      type: Array,
      default() {
        return []
      },
    },
  },
  emits: ['add-review'],
  data() {
    return {
      filtreNote: 'tous',
      filtresNote: [
        { id: 'tous', libelle: 'Tous' },
        { id: '5', libelle: '5 ★' },
        { id: '4', libelle: '4 ★' },
        { id: '3-', libelle: '≤ 3 ★' },
      ],
    }
  },
  methods: {
    envoyerAvis(review) {
      this.$emit('add-review', review)
    },
    compterNote(id) {
      if (id === 'tous') return this.reviews.length
      if (id === '5') return this.reviews.filter((r) => r.note === 5).length
      if (id === '4') return this.reviews.filter((r) => r.note === 4).length
      return this.reviews.filter((r) => r.note <= 3).length
    },
  },
  computed: {
    noteMoyenne() {
      if (this.reviews.length === 0) {
        return '0.0'
      }
      const somme = this.reviews.reduce((total, r) => total + r.note, 0)
      return (somme / this.reviews.length).toFixed(1)
    },
    repartitionNotes() {
      const total = this.reviews.length
      return [5, 4, 3, 2, 1].map((etoiles) => {
        const count = this.reviews.filter((r) => r.note === etoiles).length
        const pct = total > 0 ? Math.round((count / total) * 100) : 0
        return { etoiles, count, pct }
      })
    },
    avisFiltres() {
      if (this.filtreNote === '5') {
        return this.reviews.filter((r) => r.note === 5)
      }
      if (this.filtreNote === '4') {
        return this.reviews.filter((r) => r.note === 4)
      }
      if (this.filtreNote === '3-') {
        return this.reviews.filter((r) => r.note <= 3)
      }
      return this.reviews
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete">
      <h1>Avis des clients ({{ reviews.length }})</h1>
      <p class="texte-doux">Retours vérifiés de nos randonneurs, kayakistes et campeurs en Tunisie</p>
    </div>

    <div class="avis-grille">
      <aside class="avis-colonne-gauche">
        <!-- Carte de synthèse des notes -->
        <div v-if="reviews.length > 0" class="carte carte-synthese-notes">
          <div class="synthese-score">
            <span class="synthese-chiffre">{{ noteMoyenne }}<span class="synthese-sur-cinq"> / 5</span></span>
            <div class="synthese-meta">
              <span class="avis-etoiles-dorees" aria-hidden="true">
                <span v-for="n in 5" :key="n" :class="{ 'etoile-vide': n > Math.round(Number(noteMoyenne)) }">★</span>
              </span>
              <span class="texte-petit">Basé sur {{ reviews.length }} avis</span>
            </div>
          </div>

          <div class="synthese-barres">
            <div v-for="ligne in repartitionNotes" :key="ligne.etoiles" class="barre-ligne">
              <span class="barre-label">{{ ligne.etoiles }} ★</span>
              <div class="barre-piste">
                <div class="barre-remplissage" :style="{ width: ligne.pct + '%' }"></div>
              </div>
              <span class="barre-compte">{{ ligne.count }}</span>
            </div>
          </div>
        </div>

        <ReviewForm :packs="packs" @review-submitted="envoyerAvis" />
      </aside>

      <div class="avis-colonne-droite">
        <div class="avis-barre-filtres">
          <h2>Commentaires ({{ avisFiltres.length }})</h2>
          <div class="chips-filtres">
            <button
              v-for="f in filtresNote"
              :key="f.id"
              type="button"
              class="chip-filtre chip-filtre-compact"
              :class="{ actif: filtreNote === f.id }"
              @click="filtreNote = f.id"
            >
              {{ f.libelle }} ({{ compterNote(f.id) }})
            </button>
          </div>
        </div>

        <ReviewList v-if="avisFiltres.length > 0" :reviews="avisFiltres" :packs="packs" />
        <p v-else class="etat-vide">
          {{ reviews.length === 0 ? 'Aucun avis pour le moment. Soyez le premier !' : 'Aucun avis pour cette note.' }}
        </p>
      </div>
    </div>
  </section>
</template>
