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
  <section class="section">
    <div class="section-entete">
      <h2>Contactez-nous</h2>
    </div>

    <p v-if="envoye" class="succes">Merci {{ nom }}, votre message a bien été envoyé.</p>

    <form v-else class="formulaire" @submit.prevent="envoyer">
      <div class="champ">
        <label for="contact-nom" class="champ-label">Nom :</label>
        <input type="text" id="contact-nom" class="champ-controle" v-model="nom" />
      </div>

      <div class="champ">
        <label for="contact-email" class="champ-label">Email :</label>
        <input type="email" id="contact-email" class="champ-controle" v-model="email" />
      </div>

      <div class="champ">
        <label for="contact-sujet" class="champ-label">Sujet :</label>
        <select id="contact-sujet" class="champ-controle" v-model="sujet">
          <option v-for="s in sujets" :key="s">{{ s }}</option>
        </select>
      </div>

      <div class="champ">
        <label for="contact-message" class="champ-label">Message :</label>
        <textarea id="contact-message" class="champ-controle" v-model="message"></textarea>
        <span class="champ-aide">10 caractères minimum</span>
      </div>

      <p v-if="erreur" class="champ-erreur">{{ erreur }}</p>

      <button class="bouton" type="submit">Envoyer</button>
    </form>
  </section>
</template>
