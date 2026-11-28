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
  <div class="devis-grille section">
    <section class="carte">
      <h2>Mon panier ({{ lignes.length }})</h2>

      <p v-if="lignes.length === 0" class="etat-vide">Votre panier est vide</p>
      <ul v-else class="liste-panier">
        <li v-for="(ligne, index) in lignes" :key="index">
          <span>{{ ligne.packTitre }} - {{ ligne.nom }}</span>
          <button class="petit danger" @click="$emit('cancel-pack', ligne.id)">Retirer</button>
        </li>
      </ul>
    </section>

    <section class="carte">
      <h2>Devis</h2>

      <div class="champ">
        <label for="jours" class="champ-label">Nombre de jours :</label>
        <input type="number" id="jours" class="champ-controle" min="1" v-model.number="jours" />
      </div>

      <div class="champ">
        <label class="case-coche">
          <input type="checkbox" v-model="assuranceCasse" />
          Assurance casse
        </label>
      </div>

      <p><strong>Caution :</strong> {{ abonneClub ? 'Offerte (membre du club)' : '250 DT' }}</p>
      <p class="montant">Montant du devis : {{ montantDevis }}</p>

      <div class="actions">
        <button class="bouton secondaire" @click="afficherReglement = !afficherReglement">
          {{ afficherReglement ? 'Masquer' : 'Afficher' }} les règles de sécurité
        </button>
      </div>

      <ul v-show="afficherReglement" class="regles">
        <li v-for="regle in reglesSecurite" :key="regle">{{ regle }}</li>
      </ul>
    </section>
  </div>
</template>
