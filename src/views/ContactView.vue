<script>
export default {
  name: 'ContactView',
  inheritAttrs: false,
  data() {
    return {
      nom: '',
      email: '',
      sujet: 'Réservation',
      message: '',
      erreur: '',
      envoye: false,
      sujets: ['Réservation', 'Matériel', 'Réclamation', 'Autre'],
    }
  },
  methods: {
    envoyer() {
      if (this.nom === '' || !this.email.includes('@') || this.message.length < 10) {
        this.erreur = 'Nom, email valide et message de 10 caractères minimum sont obligatoires.'
        return
      }
      this.erreur = ''
      this.envoye = true
    },
  },
}
</script>

<template>
  <section>
    <h2>Contactez-nous</h2>

    <p v-if="envoye" class="succes">Merci {{ nom }}, votre message a bien été envoyé.</p>

    <form v-else class="formulaire" @submit.prevent="envoyer">
      <label for="contact-nom">Nom :</label>
      <input type="text" id="contact-nom" v-model="nom" />

      <label for="contact-email">Email :</label>
      <input type="email" id="contact-email" v-model="email" />

      <label for="contact-sujet">Sujet :</label>
      <select id="contact-sujet" v-model="sujet">
        <option v-for="s in sujets" :key="s">{{ s }}</option>
      </select>

      <label for="contact-message">Message :</label>
      <textarea id="contact-message" v-model="message"></textarea>

      <p v-if="erreur" class="erreur">{{ erreur }}</p>

      <button class="bouton" type="submit">Envoyer</button>
    </form>
  </section>
</template>
