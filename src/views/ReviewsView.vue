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
  methods: {
    envoyerAvis(review) {
      this.$emit('add-review', review)
    },
  },
  computed: {
    noteMoyenne() {
      const somme = this.reviews.reduce((total, r) => total + r.note, 0)
      return (somme / this.reviews.length).toFixed(1)
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete">
      <h1>Avis des clients ({{ reviews.length }})</h1>
      <p v-if="reviews.length > 0" class="montant">Note moyenne : {{ noteMoyenne }} / 5 ★</p>
    </div>

    <ReviewForm :packs="packs" @review-submitted="envoyerAvis" />

    <ReviewList v-if="reviews.length > 0" :reviews="reviews" :packs="packs" />
    <p v-else class="etat-vide">Aucun avis pour le moment. Soyez le premier !</p>
  </section>
</template>
