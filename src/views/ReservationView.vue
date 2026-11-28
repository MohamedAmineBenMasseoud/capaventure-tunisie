<script>
function formaterDateLocale(date) {
  const annee = date.getFullYear()
  const mois = String(date.getMonth() + 1).padStart(2, '0')
  const jour = String(date.getDate()).padStart(2, '0')
  return annee + '-' + mois + '-' + jour
}

export default {
  name: 'ReservationView',
  inheritAttrs: false,
  props: {
    packs: {
      type: Array,
      required: true,
    },
    inventaire: {
      type: Array,
      default() {
        return []
      },
    },
    panier: {
      type: Array,
      required: true,
    },
    abonneClub: {
      type: Boolean,
      required: true,
    },
    reservations: {
      type: Array,
      default() {
        return []
      },
    },
  },
  emits: ['create-reservation'],
  data() {
    const aujourdhui = new Date()
    const finDefaut = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() + 2)
    return {
      nom: '',
      email: '',
      telephone: '',
      modePaiement: "Paiement à l'agence",
      modesPaiement: ["Paiement à l'agence", 'Carte bancaire (simulation)'],
      conditionsAcceptees: false,
      dateDebut: this.$route.query.debut || formaterDateLocale(aujourdhui),
      dateFin: this.$route.query.fin || formaterDateLocale(finDefaut),
      assuranceCasse: this.$route.query.assurance === '1',
      champsTouches: {
        nom: false,
        email: false,
        telephone: false,
        conditions: false,
      },
    }
  },
  computed: {
    toutesVariantes() {
      const variantesPacks = this.packs.flatMap((p) =>
        p.variantes.map((v) => ({
          id: v.id,
          nom: v.nom,
          packTitre: p.titre,
          prixJour: p.prixJour,
          places: v.places,
        }))
      )
      const articlesEquipement = this.inventaire.map((a) => ({
        id: a.id,
        nom: 'Équipement individuel',
        packTitre: a.equipement,
        prixJour: a.prixJour,
        places: a.stock,
      }))
      return [...variantesPacks, ...articlesEquipement]
    },
    lignes() {
      const comptes = {}
      for (const id of this.panier) {
        comptes[id] = (comptes[id] || 0) + 1
      }
      return Object.keys(comptes)
        .map((idStr) => {
          const variante = this.toutesVariantes.find((v) => v.id === Number(idStr))
          if (!variante) {
            return null
          }
          return {
            id: variante.id,
            packTitre: variante.packTitre,
            nom: variante.nom,
            prixJour: variante.prixJour,
            quantite: Math.min(comptes[idStr], variante.places),
          }
        })
        .filter((l) => l !== null && l.quantite > 0)
    },
    nombreJours() {
      const debut = new Date(this.dateDebut + 'T00:00:00')
      const fin = new Date(this.dateFin + 'T00:00:00')
      const diffMs = fin.getTime() - debut.getTime()
      const jours = Math.round(diffMs / (1000 * 60 * 60 * 24))
      return jours >= 1 ? jours : 1
    },
    sousTotal() {
      return this.lignes.reduce((total, l) => total + l.prixJour * l.quantite * this.nombreJours, 0)
    },
    montantAssurance() {
      return this.assuranceCasse ? this.sousTotal * 0.15 : 0
    },
    montantApresAssurance() {
      return this.sousTotal + this.montantAssurance
    },
    montantReduction() {
      return this.abonneClub ? this.montantApresAssurance * 0.1 : 0
    },
    totalFinal() {
      return this.montantApresAssurance - this.montantReduction
    },
    tvaIncluse() {
      return (this.totalFinal * 19) / 119
    },
    erreurNom() {
      if (this.nom.trim().length < 2) {
        return 'Veuillez saisir votre nom complet (2 caractères minimum).'
      }
      return ''
    },
    erreurEmail() {
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!regexEmail.test(this.email.trim())) {
        return 'Veuillez saisir une adresse e-mail valide.'
      }
      return ''
    },
    erreurTelephone() {
      const chiffres = this.telephone.replace(/\D/g, '')
      if (chiffres.length < 8) {
        return 'Veuillez saisir un numéro de téléphone valide (8 chiffres minimum).'
      }
      return ''
    },
    erreurConditions() {
      if (!this.conditionsAcceptees) {
        return 'Vous devez accepter les conditions de location.'
      }
      return ''
    },
    formulaireValide() {
      return (
        this.lignes.length > 0 &&
        this.erreurNom === '' &&
        this.erreurEmail === '' &&
        this.erreurTelephone === '' &&
        this.erreurConditions === ''
      )
    },
  },
  methods: {
    validerReservation() {
      this.champsTouches.nom = true
      this.champsTouches.email = true
      this.champsTouches.telephone = true
      this.champsTouches.conditions = true

      if (!this.formulaireValide) {
        return
      }

      const reference = 'CAP-' + (1001 + this.reservations.length)
      const nouvelleReservation = {
        reference,
        dateCreation: formaterDateLocale(new Date()),
        client: {
          nom: this.nom.trim(),
          email: this.email.trim(),
          telephone: this.telephone.trim(),
        },
        modePaiement: this.modePaiement,
        lignes: this.lignes.map((l) => ({ ...l })),
        dateDebut: this.dateDebut,
        dateFin: this.dateFin,
        nombreJours: this.nombreJours,
        assuranceCasse: this.assuranceCasse,
        abonneClub: this.abonneClub,
        sousTotal: Number(this.sousTotal.toFixed(2)),
        montantAssurance: Number(this.montantAssurance.toFixed(2)),
        montantReduction: Number(this.montantReduction.toFixed(2)),
        tva: Number(this.tvaIncluse.toFixed(2)),
        total: Number(this.totalFinal.toFixed(2)),
        statut: 'Confirmée',
      }

      this.$emit('create-reservation', nouvelleReservation)
      // Redirige vers la page de confirmation avec la référence générée
      this.$router.push({ name: 'confirmation', params: { reference } })
    },
  },
}
</script>

<template>
  <section class="section">
    <nav class="fil-ariane" aria-label="Fil d'Ariane">
      <RouterLink to="/panier">Panier</RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Finaliser la réservation</span>
    </nav>

    <div class="section-entete">
      <h1>Finaliser ma réservation</h1>
      <p class="texte-doux">Renseignez vos coordonnées et choisissez votre mode de règlement</p>
    </div>

    <div v-if="lignes.length === 0" class="etat-vide carte carte-moderne">
      <h2>Aucun pack à réserver</h2>
      <p class="texte-doux">Ajoutez au moins un pack à votre panier avant de valider une réservation.</p>
      <RouterLink to="/packs" class="bouton bouton-pill">Voir les packs →</RouterLink>
    </div>

    <div v-else class="panier-grille">
      <form class="carte carte-moderne formulaire-reservation" @submit.prevent="validerReservation" novalidate>
        <h2>Coordonnées du locataire</h2>

        <div class="champ">
          <label for="res-nom" class="champ-label">Nom complet</label>
          <input
            type="text"
            id="res-nom"
            class="champ-controle"
            v-model="nom"
            placeholder="Ex : Sami Ben Ali"
            @blur="champsTouches.nom = true"
          />
          <p v-if="champsTouches.nom && erreurNom" class="champ-erreur">{{ erreurNom }}</p>
        </div>

        <div class="champ">
          <label for="res-email" class="champ-label">Adresse e-mail</label>
          <input
            type="email"
            id="res-email"
            class="champ-controle"
            v-model="email"
            placeholder="Ex : sami@exemple.tn"
            @blur="champsTouches.email = true"
          />
          <p v-if="champsTouches.email && erreurEmail" class="champ-erreur">{{ erreurEmail }}</p>
        </div>

        <div class="champ">
          <label for="res-tel" class="champ-label">Téléphone</label>
          <input
            type="tel"
            id="res-tel"
            class="champ-controle"
            v-model="telephone"
            placeholder="Ex : 22 345 678"
            @blur="champsTouches.telephone = true"
          />
          <p v-if="champsTouches.telephone && erreurTelephone" class="champ-erreur">{{ erreurTelephone }}</p>
        </div>

        <div class="champ">
          <span class="champ-label">Mode de paiement</span>
          <div class="paiement-options">
            <label
              v-for="mode in modesPaiement"
              :key="mode"
              class="paiement-carte"
              :class="{ actif: modePaiement === mode }"
            >
              <input type="radio" name="paiement" :value="mode" v-model="modePaiement" />
              <span>{{ mode }}</span>
            </label>
          </div>
        </div>

        <div class="champ">
          <label class="case-coche">
            <input
              type="checkbox"
              v-model="conditionsAcceptees"
              @change="champsTouches.conditions = true"
            />
            <span>J'accepte les conditions de location et de restitution du matériel</span>
          </label>
          <p v-if="champsTouches.conditions && erreurConditions" class="champ-erreur">{{ erreurConditions }}</p>
        </div>

        <button
          type="submit"
          class="bouton bouton-pill bouton-pleine-largeur"
          :disabled="!formulaireValide"
        >
          Confirmer la réservation ({{ totalFinal.toFixed(2) }} DT)
        </button>
      </form>

      <!-- Colonne droite sticky : Récapitulatif -->
      <aside class="panier-colonne-droite">
        <section class="carte carte-moderne carte-devis-sticky">
          <h2>Récapitulatif</h2>
          <p class="texte-petit" style="margin-bottom: 1rem">
            Du <strong>{{ dateDebut }}</strong> au <strong>{{ dateFin }}</strong>
            ({{ nombreJours }} {{ nombreJours > 1 ? 'jours' : 'jour' }})
          </p>

          <ul class="liste-recap-compacte">
            <li v-for="l in lignes" :key="l.id">
              <div>
                <strong>{{ l.packTitre }}</strong>
                <div class="texte-petit">{{ l.nom }} · × {{ l.quantite }}</div>
              </div>
              <strong>{{ (l.prixJour * l.quantite * nombreJours).toFixed(2) }} DT</strong>
            </li>
          </ul>

          <div class="devis-recap-lignes">
            <div class="devis-ligne">
              <span>Sous-total</span>
              <span>{{ sousTotal.toFixed(2) }} DT</span>
            </div>
            <div v-if="assuranceCasse" class="devis-ligne">
              <span>Assurance casse (+15 %)</span>
              <span>+{{ montantAssurance.toFixed(2) }} DT</span>
            </div>
            <div v-if="abonneClub" class="devis-ligne ok">
              <span>Réduction membre (-10 %)</span>
              <span>-{{ montantReduction.toFixed(2) }} DT</span>
            </div>
            <div class="devis-ligne">
              <span>Caution</span>
              <span>{{ abonneClub ? 'Offerte (membre)' : '250.00 DT' }}</span>
            </div>
            <div class="devis-ligne devis-total">
              <span>Total à payer</span>
              <span>{{ totalFinal.toFixed(2) }} DT</span>
            </div>
            <div class="devis-ligne texte-petit">
              <span>dont TVA 19 %</span>
              <span>{{ tvaIncluse.toFixed(2) }} DT</span>
            </div>
          </div>

          <RouterLink to="/panier" class="bouton bouton-secondaire bouton-pill bouton-pleine-largeur" style="margin-top: 1rem">
            ← Modifier mon panier
          </RouterLink>
        </section>
      </aside>
    </div>
  </section>
</template>
