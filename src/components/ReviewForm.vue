<script>
export default {
  name: 'ReviewForm',
  props: {
    packs: {
      type: Array,
      default() {
        return []
      },
    },
    packIdFixe: {
      type: Number,
      default: null,
    },
  },
  emits: ['review-submitted'],
  data() {
    return {
      nom: '',
      avis: '',
      note: 5,
      noteSurvol: 0,
      packIdSelectionne: null,
      menuPackOuvert: false,
      erreur: '',
    }
  },
  // Ferme le menu déroulant des packs au clic à l'extérieur ou avec Échap
  mounted() {
    window.addEventListener('click', this.fermerMenuSurClic)
    window.addEventListener('keydown', this.fermerMenuSurEchap)
  },
  beforeUnmount() {
    window.removeEventListener('click', this.fermerMenuSurClic)
    window.removeEventListener('keydown', this.fermerMenuSurEchap)
  },
  computed: {
    libellePackSelectionne() {
      if (this.packIdSelectionne === null) {
        return 'Choisir un pack'
      }
      const pack = this.packs.find((p) => p.id === this.packIdSelectionne)
      return pack ? pack.titre : 'Choisir un pack'
    },
    etoilesAffichees() {
      return this.noteSurvol > 0 ? this.noteSurvol : this.note
    },
  },
  methods: {
    choisirPack(id) {
      this.packIdSelectionne = id
      this.menuPackOuvert = false
      this.erreur = ''
    },
    fermerMenuSurClic(event) {
      if (!event.target.closest('.dropdown-pack-avis')) {
        this.menuPackOuvert = false
      }
    },
    fermerMenuSurEchap(event) {
      if (event.key === 'Escape') {
        this.menuPackOuvert = false
      }
    },
    onSubmit() {
      const packIdFinal = this.packIdFixe !== null ? this.packIdFixe : this.packIdSelectionne
      const nomPropre = this.nom.trim()
      const avisPropre = this.avis.trim()

      if (packIdFinal === null) {
        this.erreur = 'Veuillez sélectionner le pack concerné.'
        return
      }
      if (nomPropre.length < 2) {
        this.erreur = 'Votre nom doit contenir au moins 2 caractères.'
        return
      }
      if (avisPropre.length < 10) {
        this.erreur = 'Votre commentaire doit contenir au moins 10 caractères.'
        return
      }

      this.erreur = ''
      this.$emit('review-submitted', {
        packId: Number(packIdFinal),
        nom: nomPropre,
        avis: avisPropre,
        note: Number(this.note),
      })
      this.nom = ''
      this.avis = ''
      this.note = 5
      this.noteSurvol = 0
      this.packIdSelectionne = null
    },
  },
}
</script>

<template>
  <form class="formulaire formulaire-avis" @submit.prevent="onSubmit">
    <h3>Laisser un avis</h3>

    <div v-if="packIdFixe === null && packs.length > 0" class="champ">
      <span class="champ-label">Pack concerné :</span>
      <div class="dropdown-custom dropdown-pack-avis">
        <button
          type="button"
          class="dropdown-bouton dropdown-bouton-form"
          :class="{ actif: packIdSelectionne !== null, ouvert: menuPackOuvert }"
          :aria-expanded="menuPackOuvert"
          aria-haspopup="listbox"
          @click.stop="menuPackOuvert = !menuPackOuvert"
        >
          <span class="dropdown-texte-coupe">{{ libellePackSelectionne }}</span>
          <svg class="dropdown-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>

        <Transition name="dropdown-pop">
          <ul v-if="menuPackOuvert" class="dropdown-liste dropdown-liste-pleine" role="listbox" aria-label="Choisir un pack">
            <li
              v-for="p in packs"
              :key="p.id"
              role="option"
              :aria-selected="packIdSelectionne === p.id"
            >
              <button
                type="button"
                class="dropdown-option"
                :class="{ selectionne: packIdSelectionne === p.id }"
                @click="choisirPack(p.id)"
              >
                <span>{{ p.titre }}</span>
                <span v-if="packIdSelectionne === p.id" class="dropdown-check" aria-hidden="true">✓</span>
              </button>
            </li>
          </ul>
        </Transition>
      </div>
    </div>

    <div class="champ">
      <label for="nom" class="champ-label">Votre nom :</label>
      <input
        type="text"
        id="nom"
        class="champ-controle"
        v-model="nom"
        minlength="2"
        placeholder="Ex : Amine Ben Salah"
      />
    </div>

    <div class="champ">
      <label for="avis" class="champ-label">Votre commentaire :</label>
      <textarea
        id="avis"
        class="champ-controle"
        v-model="avis"
        minlength="10"
        placeholder="Partagez votre expérience avec le matériel (10 caractères min.)..."
      ></textarea>
    </div>

    <div class="champ">
      <span class="champ-label">Note :</span>
      <div class="etoiles-saisie" role="radiogroup" aria-label="Note sur 5">
        <button
          v-for="n in 5"
          :key="n"
          type="button"
          class="etoile-btn"
          :class="{ active: n <= etoilesAffichees }"
          :aria-label="n + (n > 1 ? ' étoiles' : ' étoile')"
          :aria-checked="note === n"
          role="radio"
          @mouseenter="noteSurvol = n"
          @mouseleave="noteSurvol = 0"
          @click="note = n"
        >
          ★
        </button>
        <span class="texte-petit note-texte">{{ note }} / 5</span>
      </div>
    </div>

    <p v-if="erreur" class="champ-erreur">{{ erreur }}</p>

    <button class="bouton bouton-pill bouton-pleine-largeur" type="submit">Publier l'avis</button>
  </form>
</template>
