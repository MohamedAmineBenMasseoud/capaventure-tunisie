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

    <div class="champ">
      <label for="nom" class="champ-label">Votre nom :</label>
      <input type="text" id="nom" class="champ-controle" v-model="nom" />
    </div>

    <div class="champ">
      <label for="avis" class="champ-label">Votre commentaire :</label>
      <textarea id="avis" class="champ-controle" v-model="avis"></textarea>
    </div>

    <div class="champ">
      <label for="note" class="champ-label">Note :</label>
      <select id="note" class="champ-controle" v-model.number="note">
        <option v-for="n in 5" :key="n">{{ n }}</option>
      </select>
    </div>

    <button class="bouton" type="submit">Publier l'avis</button>
  </form>
</template>
