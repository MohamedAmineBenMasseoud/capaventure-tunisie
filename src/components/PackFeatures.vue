<script>
export default {
  name: 'PackFeatures',
  props: {
    equipements: {
      type: Array,
      required: true,
    },
  },
}
</script>

<template>
  <ul class="equipements">
    <li v-for="equipement in equipements" :key="equipement">{{ equipement }}</li>
  </ul>
</template>
