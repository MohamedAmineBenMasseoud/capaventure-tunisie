<script>
export default {
  name: 'ReviewForm',
  emits: ['review-submitted'],
  data() {
    return {
      nom: '',
      avis: '',
      note: null,
    }
  },
  methods: {
    onSubmit() {
      if (this.nom === '' || this.avis === '' || this.note === null) {
        alert('Veuillez remplir tous les champs.')
        return
      }
      this.$emit('review-submitted', {
        nom: this.nom,
        avis: this.avis,
        note: this.note,
      })
      this.nom = ''
      this.avis = ''
      this.note = null
    },
  },
}
</script>

<template>
  <form class="formulaire" @submit.prevent="onSubmit">
    <h3>Laisser un avis</h3>

    <label for="nom">Votre nom :</label>
    <input type="text" id="nom" v-model="nom" />

    <label for="avis">Votre commentaire :</label>
    <textarea id="avis" v-model="avis"></textarea>

    <label for="note">Note :</label>
    <select id="note" v-model.number="note">
      <option v-for="n in 5" :key="n">{{ n }}</option>
    </select>

    <button class="bouton" type="submit">Publier l'avis</button>
  </form>
</template>
