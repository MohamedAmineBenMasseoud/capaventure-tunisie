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
        <strong>{{ review.nom }}</strong> : {{ review.note }}/5
        <p>{{ review.avis }}</p>
      </li>
    </ul>
  </div>
</template>
