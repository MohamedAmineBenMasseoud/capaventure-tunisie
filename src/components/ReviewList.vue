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
    initiales(nom) {
      const mots = nom.trim().split(/\s+/).filter(Boolean)
      if (mots.length === 0) {
        return '?'
      }
      if (mots.length === 1) {
        return mots[0].slice(0, 2).toUpperCase()
      }
      return (mots[0][0] + mots[mots.length - 1][0]).toUpperCase()
    },
    classeNote(note) {
      if (note >= 4) return 'ok'
      if (note === 3) return 'faible'
      return 'bas'
    },
  },
}
</script>

<template>
  <div class="liste-avis">
    <ul>
      <li v-for="(review, index) in reviews" :key="index" class="carte-avis">
        <div class="avis-entete">
          <div class="avis-auteur-bloc">
            <span class="avis-avatar" aria-hidden="true">{{ initiales(review.nom) }}</span>
            <div class="avis-auteur-infos">
              <strong>{{ review.nom }}</strong>
              <span v-if="packs.length > 0 && titrePack(review.packId)" class="avis-pack-badge">
                {{ titrePack(review.packId) }}
              </span>
            </div>
          </div>

          <div class="avis-note-bloc">
            <span class="avis-etoiles-dorees" :aria-label="review.note + ' étoiles sur 5'">
              <span v-for="n in 5" :key="n" :class="{ 'etoile-vide': n > review.note }">★</span>
            </span>
            <span class="avis-note-pill" :class="classeNote(review.note)">{{ review.note }}/5</span>
          </div>
        </div>

        <p class="avis-commentaire">{{ review.avis }}</p>
      </li>
    </ul>
  </div>
</template>
