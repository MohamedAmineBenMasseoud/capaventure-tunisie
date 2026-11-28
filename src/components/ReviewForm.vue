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
      packIdSelectionne: '',
      erreur: '',
    }
  },
  methods: {
    onSubmit() {
      const packIdFinal = this.packIdFixe !== null ? this.packIdFixe : this.packIdSelectionne
      if (this.nom.trim() === '' || this.avis.trim() === '' || this.note === null || packIdFinal === '') {
        this.erreur = 'Veuillez choisir un pack, indiquer votre nom, une note et un commentaire.'
        return
      }
      this.erreur = ''
      this.$emit('review-submitted', {
        packId: Number(packIdFinal),
        nom: this.nom.trim(),
        avis: this.avis.trim(),
        note: Number(this.note),
      })
      this.nom = ''
      this.avis = ''
      this.note = 5
      this.packIdSelectionne = ''
    },
  },
}
</script>

<template>
  <form class="formulaire" @submit.prevent="onSubmit">
    <h3>Laisser un avis</h3>

    <div v-if="packIdFixe === null && packs.length > 0" class="champ">
      <label for="avis-pack" class="champ-label">Pack concerné :</label>
      <select id="avis-pack" class="champ-controle" v-model.number="packIdSelectionne">
        <option value="" disabled>Choisir un pack</option>
        <option v-for="p in packs" :key="p.id" :value="p.id">{{ p.titre }}</option>
      </select>
    </div>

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
        <option v-for="n in 5" :key="n" :value="n">{{ n }} / 5</option>
      </select>
    </div>

    <p v-if="erreur" class="champ-erreur">{{ erreur }}</p>

    <button class="bouton bouton-pill" type="submit">Publier l'avis</button>
  </form>
</template>
