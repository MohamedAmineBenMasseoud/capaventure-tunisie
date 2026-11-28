<script>
export default {
  name: 'ReservationsView',
  inheritAttrs: false,
  props: {
    reservations: {
      type: Array,
      required: true,
    },
  },
  emits: ['cancel-reservation'],
  methods: {
    annuler(reference) {
      this.$emit('cancel-reservation', reference)
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete entete-avec-action">
      <div>
        <h1>Mes réservations ({{ reservations.length }})</h1>
        <p class="texte-doux">Consultez vos réservations confirmées ou annulez si vos plans changent</p>
      </div>
      <RouterLink to="/packs" class="bouton bouton-pill">Nouvelle réservation →</RouterLink>
    </div>

    <div v-if="reservations.length === 0" class="etat-vide carte carte-moderne">
      <h2>Aucune réservation pour le moment</h2>
      <p class="texte-doux">Ajoutez un pack au panier puis validez votre réservation pour la retrouver ici.</p>
      <RouterLink to="/packs" class="bouton bouton-pill">Découvrir les packs →</RouterLink>
    </div>

    <div v-else class="liste-reservations">
      <article v-for="res in reservations" :key="res.reference" class="carte carte-moderne reservation-carte">
        <div class="reservation-carte-entete">
          <div>
            <div class="pack-meta-ligne">
              <strong>{{ res.reference }}</strong>
              <span
                class="badge"
                :class="res.statut === 'Confirmée' ? 'badge-succes' : 'badge-complet'"
              >
                {{ res.statut }}
              </span>
            </div>
            <p class="texte-petit">
              Du {{ res.dateDebut }} au {{ res.dateFin }} ({{ res.nombreJours }}
              {{ res.nombreJours > 1 ? 'jours' : 'jour' }}) · {{ res.client.nom }}
            </p>
          </div>

          <p class="montant">{{ res.total.toFixed(2) }} DT</p>
        </div>

        <ul class="reservation-lignes-resume">
          <li v-for="l in res.lignes" :key="l.id">
            <span>{{ l.packTitre }} ({{ l.nom }})</span>
            <strong>× {{ l.quantite }}</strong>
          </li>
        </ul>

        <div class="actions">
          <RouterLink
            :to="{ name: 'confirmation', params: { reference: res.reference } }"
            class="bouton bouton-secondaire bouton-pill"
          >
            Voir le récapitulatif
          </RouterLink>
          <button
            v-if="res.statut === 'Confirmée'"
            type="button"
            class="bouton-supprimer-doux"
            @click="annuler(res.reference)"
          >
            Annuler la réservation
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
