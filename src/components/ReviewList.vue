<script>
export default {
  name: 'ReviewList',
  props: {
    reviews: {
      type: Array,
      required: true,
    },
  },
}
</script>

<template>
  <div class="liste-avis">
    <h3>Commentaires :</h3>
    <ul>
      <li v-for="(review, index) in reviews" :key="index">
        <strong>{{ review.nom }}</strong>
        <span class="badge badge-categorie" style="margin-left: 0.5rem">{{ review.note }}/5</span>
        <p style="margin-top: 0.5rem">{{ review.avis }}</p>
      </li>
    </ul>
  </div>
</template>
