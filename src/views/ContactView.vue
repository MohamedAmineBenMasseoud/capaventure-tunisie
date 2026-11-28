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
      envoye: false,
      champsTouches: {
        nom: false,
        email: false,
        message: false,
      },
      sujets: ['Réservation', 'Information', 'Matériel', 'Partenariat', 'Autre'],
    }
  },
  computed: {
    erreurNom() {
      if (!this.champsTouches.nom) return ''
      if (this.nom.trim().length < 2) {
        return 'Le nom doit contenir au moins 2 caractères.'
      }
      return ''
    },
    erreurEmail() {
      if (!this.champsTouches.email) return ''
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!regexEmail.test(this.email.trim())) {
        return 'Veuillez saisir une adresse e-mail valide.'
      }
      return ''
    },
    erreurMessage() {
      if (!this.champsTouches.message) return ''
      if (this.message.trim().length < 10) {
        return 'Le message doit contenir au moins 10 caractères.'
      }
      return ''
    },
    formulaireValide() {
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return (
        this.nom.trim().length >= 2 &&
        regexEmail.test(this.email.trim()) &&
        this.message.trim().length >= 10
      )
    },
  },
  methods: {
    marquerTouche(champ) {
      this.champsTouches[champ] = true
    },
    envoyer() {
      this.champsTouches.nom = true
      this.champsTouches.email = true
      this.champsTouches.message = true
      if (!this.formulaireValide) return
      this.envoye = true
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete">
      <h2>Contactez-nous</h2>
      <p class="contact-sous-titre">
        Une question sur un pack, une réservation ou le matériel ? Écrivez-nous, nous répondons sous 24 h.
      </p>
    </div>

    <div class="contact-grille">
      <div v-if="envoye" class="carte contact-confirmation" role="status">
        <p class="succes">
          Merci, votre message a bien été envoyé. Nous vous répondons sous 24 h.
        </p>
        <RouterLink to="/" class="bouton">Retour à l'accueil</RouterLink>
      </div>

      <form v-else class="formulaire contact-formulaire" @submit.prevent="envoyer" novalidate>
        <div class="champ">
          <label for="contact-nom" class="champ-label">Nom :</label>
          <input
            type="text"
            id="contact-nom"
            class="champ-controle"
            v-model="nom"
            :aria-invalid="Boolean(erreurNom)"
            @blur="marquerTouche('nom')"
          />
          <span v-if="erreurNom" class="champ-erreur">{{ erreurNom }}</span>
        </div>

        <div class="champ">
          <label for="contact-email" class="champ-label">Email :</label>
          <input
            type="email"
            id="contact-email"
            class="champ-controle"
            v-model="email"
            :aria-invalid="Boolean(erreurEmail)"
            @blur="marquerTouche('email')"
          />
          <span v-if="erreurEmail" class="champ-erreur">{{ erreurEmail }}</span>
        </div>

        <div class="champ">
          <label for="contact-sujet" class="champ-label">Sujet :</label>
          <select id="contact-sujet" class="champ-controle" v-model="sujet">
            <option v-for="s in sujets" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>

        <div class="champ">
          <label for="contact-message" class="champ-label">Message :</label>
          <textarea
            id="contact-message"
            class="champ-controle"
            rows="4"
            v-model="message"
            :aria-invalid="Boolean(erreurMessage)"
            @blur="marquerTouche('message')"
          ></textarea>
          <span v-if="erreurMessage" class="champ-erreur">{{ erreurMessage }}</span>
          <span v-else class="champ-aide">10 caractères minimum</span>
        </div>

        <button class="bouton" type="submit" :disabled="!formulaireValide">Envoyer</button>
      </form>

      <aside class="carte contact-coordonnees">
        <h3>Nos coordonnées</h3>
        <ul class="coordonnees-liste">
          <li>
            <span class="coordonnees-label">Adresse</span>
            <span class="coordonnees-valeur">14 Av. Habib Bourguiba, 1001 Tunis &amp; Djerba</span>
          </li>
          <li>
            <span class="coordonnees-label">Téléphone</span>
            <span class="coordonnees-valeur">
              <a href="tel:+21671234567">+216 71 234 567</a>
            </span>
          </li>
          <li>
            <span class="coordonnees-label">E-mail</span>
            <span class="coordonnees-valeur">
              <a href="mailto:bonjour@capaventure.tn">bonjour@capaventure.tn</a>
            </span>
          </li>
          <li>
            <span class="coordonnees-label">Horaires</span>
            <span class="coordonnees-valeur">Lun – Sam : 08h00 – 19h00</span>
          </li>
        </ul>
      </aside>
    </div>
  </section>
</template>
