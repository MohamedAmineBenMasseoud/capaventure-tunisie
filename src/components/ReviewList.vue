<script>
export default {
  name: 'ReviewList',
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
  methods: {
    titrePack(packId) {
      const pack = this.packs.find((p) => p.id === packId)
      return pack ? pack.titre : ''
    },
  },
}
</script>

<template>
  <div class="liste-avis">
    <h3>Commentaires ({{ reviews.length }})</h3>
    <ul>
      <li v-for="(review, index) in reviews" :key="index">
        <div class="avis-entete">
          <strong>{{ review.nom }}</strong>
          <span class="badge badge-categorie">{{ review.note }}/5 ★</span>
        </div>
        <p v-if="packs.length > 0 && titrePack(review.packId)" class="texte-petit">
          Pack : {{ titrePack(review.packId) }}
        </p>
        <p style="margin-top: 0.5rem">{{ review.avis }}</p>
      </li>
    </ul>
  </div>
</template>
