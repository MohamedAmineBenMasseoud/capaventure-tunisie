<script>
export default {
  name: 'CartView',
  inheritAttrs: false,
  props: {
    packs: {
      type: Array,
      required: true,
    },
    panier: {
      type: Array,
      required: true,
    },
    abonneClub: {
      type: Boolean,
      required: true,
    },
    tarifJournalierBase: {
      type: Number,
      required: true,
    },
    reglesSecurite: {
      type: Array,
      required: true,
    },
  },
  emits: ['cancel-pack'],
  data() {
    return {
      jours: 1,
      assuranceCasse: false,
      afficherReglement: false,
    }
  },
  computed: {
    toutesVariantes() {
      return this.packs.flatMap((p) => p.variantes.map((v) => ({ id: v.id, nom: v.nom, packTitre: p.titre })))
    },
    lignes() {
      return this.panier
        .map((id) => this.toutesVariantes.find((v) => v.id === id))
        .filter((ligne) => ligne !== undefined)
    },
    montantDevis() {
      const jours = this.jours > 0 ? this.jours : 1
      let montant = this.lignes.length * this.tarifJournalierBase * jours
      if (this.assuranceCasse) {
        montant = montant * 1.15
      }
      if (this.abonneClub) {
        montant = montant * 0.9
      }
      return montant.toFixed(2) + ' DT'
    },
  },
}
</script>

<template>
  <section>
    <h2>Mon panier ({{ lignes.length }})</h2>

    <p v-if="lignes.length === 0" class="vide">Votre panier est vide</p>
    <ul v-else class="liste-panier">
      <li v-for="(ligne, index) in lignes" :key="index">
        {{ ligne.packTitre }} - {{ ligne.nom }}
        <button class="petit danger" @click="$emit('cancel-pack', ligne.id)">Retirer</button>
      </li>
    </ul>
  </section>

  <section>
    <h2>Devis</h2>

    <label for="jours">Nombre de jours :</label>
    <input type="number" id="jours" min="1" v-model.number="jours" />

    <label class="inline">
      <input type="checkbox" v-model="assuranceCasse" />
      Assurance casse
    </label>

    <p>Caution : {{ abonneClub ? 'Offerte (membre du club)' : '250 DT' }}</p>
    <p class="montant">Montant du devis : {{ montantDevis }}</p>

    <button class="bouton secondaire" @click="afficherReglement = !afficherReglement">
      {{ afficherReglement ? 'Masquer' : 'Afficher' }} les règles de sécurité
    </button>
    <ul v-show="afficherReglement" class="regles">
      <li v-for="regle in reglesSecurite" :key="regle">{{ regle }}</li>
    </ul>
  </section>
</template>
