<script>
export default {
  name: 'ConfirmationView',
  inheritAttrs: false,
  props: {
    reference: {
      type: String,
      required: true,
    },
    reservations: {
      type: Array,
      required: true,
    },
  },
  computed: {
    reservation() {
      return this.reservations.find((r) => r.reference === this.reference)
    },
  },
  methods: {
    imprimer() {
      window.print()
    },
  },
}
</script>

<template>
  <section v-if="reservation" class="section confirmation-conteneur">
    <div class="carte carte-moderne confirmation-carte">
      <div class="confirmation-entete">
        <div>
          <span class="badge" :class="reservation.statut === 'Confirmée' ? 'badge-succes' : 'badge-complet'">
            {{ reservation.statut }}
          </span>
          <h1 style="margin-top: 0.5rem">Réservation {{ reservation.reference }}</h1>
          <p class="texte-doux">Enregistrée le {{ reservation.dateCreation }}</p>
        </div>

        <button type="button" class="bouton bouton-secondaire bouton-pill no-print" @click="imprimer">
          Imprimer le reçu
        </button>
      </div>

      <div class="confirmation-infos-grille">
        <div class="confirmation-bloc">
          <h3>Client</h3>
          <p>{{ reservation.client.nom }}</p>
          <p class="texte-petit">{{ reservation.client.email }}</p>
          <p class="texte-petit">{{ reservation.client.telephone }}</p>
        </div>

        <div class="confirmation-bloc">
          <h3>Période de location</h3>
          <p>Du <strong>{{ reservation.dateDebut }}</strong> au <strong>{{ reservation.dateFin }}</strong></p>
          <p class="texte-petit">Durée : {{ reservation.nombreJours }} {{ reservation.nombreJours > 1 ? 'jours' : 'jour' }}</p>
        </div>

        <div class="confirmation-bloc">
          <h3>Règlement & caution</h3>
          <p>{{ reservation.modePaiement }}</p>
          <p class="texte-petit">Caution : {{ reservation.abonneClub ? 'Offerte (membre)' : '250.00 DT' }}</p>
        </div>
      </div>

      <div class="tableau-conteneur" style="margin: 1.25rem 0">
        <table class="tableau">
          <thead>
            <tr>
              <th>Pack</th>
              <th>Variante</th>
              <th>Quantité</th>
              <th>Tarif / jour</th>
              <th style="text-align: right">Sous-total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="ligne in reservation.lignes" :key="ligne.id">
              <td><strong>{{ ligne.packTitre }}</strong></td>
              <td>{{ ligne.nom }}</td>
              <td>{{ ligne.quantite }}</td>
              <td>{{ ligne.prixJour }} DT</td>
              <td style="text-align: right">
                <strong>{{ (ligne.prixJour * ligne.quantite * reservation.nombreJours).toFixed(2) }} DT</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="devis-recap-lignes">
        <div class="devis-ligne">
          <span>Sous-total</span>
          <span>{{ reservation.sousTotal.toFixed(2) }} DT</span>
        </div>
        <div v-if="reservation.assuranceCasse" class="devis-ligne">
          <span>Assurance casse (+15 %)</span>
          <span>+{{ reservation.montantAssurance.toFixed(2) }} DT</span>
        </div>
        <div v-if="reservation.abonneClub" class="devis-ligne ok">
          <span>Réduction membre (-10 %)</span>
          <span>-{{ reservation.montantReduction.toFixed(2) }} DT</span>
        </div>
        <div class="devis-ligne devis-total">
          <span>Total TTC</span>
          <span>{{ reservation.total.toFixed(2) }} DT</span>
        </div>
        <div class="devis-ligne texte-petit">
          <span>dont TVA 19 %</span>
          <span>{{ reservation.tva.toFixed(2) }} DT</span>
        </div>
      </div>

      <div class="actions no-print" style="margin-top: 1.5rem">
        <RouterLink to="/mes-reservations" class="bouton bouton-pill">Mes réservations →</RouterLink>
        <RouterLink to="/packs" class="bouton bouton-secondaire bouton-pill">Retour au catalogue</RouterLink>
      </div>
    </div>
  </section>

  <section v-else class="section etat-vide carte carte-moderne">
    <h2>Réservation introuvable</h2>
    <p class="texte-doux">La référence « {{ reference }} » ne correspond à aucune réservation enregistrée.</p>
    <RouterLink to="/mes-reservations" class="bouton bouton-pill">Voir mes réservations</RouterLink>
  </section>
</template>
