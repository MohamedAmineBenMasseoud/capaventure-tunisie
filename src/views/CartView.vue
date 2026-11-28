<script>
import { cheminAsset } from '@/utils/assets'

function formaterDateLocale(date) {
  const annee = date.getFullYear()
  const mois = String(date.getMonth() + 1).padStart(2, '0')
  const jour = String(date.getDate()).padStart(2, '0')
  return annee + '-' + mois + '-' + jour
}

export default {
  name: 'CartView',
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
    reglesSecurite: {
      type: Array,
      required: true,
    },
  },
  emits: ['reserve-pack', 'cancel-pack', 'toggle-membre'],
  data() {
    const aujourdhui = new Date()
    const demain = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() + 2)
    return {
      aujourdHui: formaterDateLocale(aujourdhui),
      dateDebut: formaterDateLocale(aujourdhui),
      dateFin: formaterDateLocale(demain),
      assuranceCasse: false,
      afficherReglement: false,
    }
  },
  computed: {
    toutesVariantes() {
      const variantesPacks = this.packs.flatMap((p) =>
        p.variantes.map((v) => ({
          id: v.id,
          nom: v.nom,
          image: v.image,
          places: v.places,
          packTitre: p.titre,
          prixJour: p.prixJour,
          estEquipement: false,
        }))
      )
      const articlesEquipement = this.inventaire.map((a) => ({
        id: a.id,
        nom: 'Équipement individuel',
        image: '',
        places: a.stock,
        packTitre: a.equipement,
        prixJour: a.prixJour,
        estEquipement: true,
      }))
      return [...variantesPacks, ...articlesEquipement]
    },
    // Regroupe les variantes et équipements identiques du panier avec leur quantité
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
            image: variante.image,
            estEquipement: variante.estEquipement,
            prixJour: variante.prixJour,
            placesDisponibles: variante.places,
            quantite: Math.min(comptes[idStr], variante.places),
          }
        })
        .filter((ligne) => ligne !== null && ligne.quantite > 0)
    },
    totalArticles() {
      return this.lignes.reduce((total, l) => total + l.quantite, 0)
    },
    erreurDateDebut() {
      if (!this.dateDebut) {
        return 'Veuillez choisir une date de début.'
      }
      if (this.dateDebut < this.aujourdHui) {
        return 'La date de début ne peut pas être dans le passé.'
      }
      return ''
    },
    erreurDateFin() {
      if (!this.dateFin) {
        return 'Veuillez choisir une date de fin.'
      }
      if (this.dateDebut && this.dateFin < this.dateDebut) {
        return 'La date de fin doit être postérieure ou égale à la date de début.'
      }
      return ''
    },
    datesValides() {
      return this.erreurDateDebut === '' && this.erreurDateFin === ''
    },
    // Calcule la durée de location en jours avec l'objet Date (minimum 1 jour)
    nombreJours() {
      if (!this.dateDebut || !this.dateFin) {
        return 1
      }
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
  },
  methods: {
    augmenterQuantite(ligne) {
      if (ligne.quantite < ligne.placesDisponibles) {
        this.$emit('reserve-pack', ligne.id)
      }
    },
    diminuerQuantite(id) {
      this.$emit('cancel-pack', id)
    },
    retirerLigne(ligne) {
      for (let i = 0; i < ligne.quantite; i += 1) {
        this.$emit('cancel-pack', ligne.id)
      }
    },
    imageParDefaut(event) {
      if (!event.target.src.includes('placeholder.svg')) {
        event.target.src = cheminAsset('images/placeholder.svg')
      }
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete">
      <h1>Mon panier ({{ totalArticles }})</h1>
      <p class="texte-doux">Ajustez vos quantités, vos dates et vérifiez votre devis en dinars tunisiens</p>
    </div>

    <div v-if="lignes.length === 0" class="etat-vide carte carte-moderne">
      <h2>Votre panier est vide</h2>
      <p class="texte-doux">Parcourez nos packs montagne, mer et désert pour préparer votre prochaine sortie.</p>
      <RouterLink to="/packs" class="bouton bouton-pill">Découvrir les packs →</RouterLink>
    </div>

    <div v-else class="panier-grille">
      <!-- Colonne gauche : articles, dates & options -->
      <div class="panier-colonne-gauche">
        <section class="carte carte-moderne">
          <h2>Packs sélectionnés</h2>
          <ul class="liste-panier-moderne">
            <li v-for="ligne in lignes" :key="ligne.id" class="panier-article">
              <div class="panier-article-gauche">
                <div v-if="ligne.estEquipement" class="panier-icone-equipement" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 20h20L12 4 2 20z" />
                    <path d="M9 20l3-6 3 6" />
                  </svg>
                </div>
                <img
                  v-else
                  :src="ligne.image"
                  :alt="ligne.packTitre + ' - ' + ligne.nom"
                  width="96"
                  height="64"
                  class="panier-miniature"
                  @error="imageParDefaut"
                />
                <div class="panier-article-infos">
                  <strong>{{ ligne.packTitre }}</strong>
                  <span class="texte-petit">Variante : {{ ligne.nom }}</span>
                  <span class="panier-prix-unit">{{ ligne.prixJour }} DT / jour · {{ ligne.placesDisponibles }} dispo</span>
                </div>
              </div>

              <div class="panier-article-actions">
                <div class="stepper-pill" role="group" :aria-label="'Quantité pour ' + ligne.packTitre">
                  <button
                    type="button"
                    class="stepper-btn"
                    aria-label="Retirer une unité"
                    @click="diminuerQuantite(ligne.id)"
                  >
                    −
                  </button>
                  <span class="stepper-valeur">{{ ligne.quantite }}</span>
                  <button
                    type="button"
                    class="stepper-btn"
                    :disabled="ligne.quantite >= ligne.placesDisponibles"
                    aria-label="Ajouter une unité"
                    @click="augmenterQuantite(ligne)"
                  >
                    +
                  </button>
                </div>

                <button type="button" class="bouton-supprimer-doux" @click="retirerLigne(ligne)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6M14 11v6" />
                  </svg>
                  <span>Retirer</span>
                </button>
              </div>
            </li>
          </ul>
        </section>

        <section class="carte carte-moderne">
          <h2>Dates et options</h2>

          <div class="dates-grille">
            <div class="champ">
              <label for="date-debut" class="champ-label">Date de début</label>
              <input
                type="date"
                id="date-debut"
                class="champ-controle"
                v-model="dateDebut"
                :min="aujourdHui"
              />
              <p v-if="erreurDateDebut" class="champ-erreur">{{ erreurDateDebut }}</p>
            </div>

            <div class="champ">
              <label for="date-fin" class="champ-label">Date de fin</label>
              <input
                type="date"
                id="date-fin"
                class="champ-controle"
                v-model="dateFin"
                :min="dateDebut || aujourdHui"
              />
              <p v-if="erreurDateFin" class="champ-erreur">{{ erreurDateFin }}</p>
            </div>
          </div>

          <p class="texte-petit" style="margin-bottom: 1rem">
            Durée calculée : <strong>{{ nombreJours }} {{ nombreJours > 1 ? 'jours' : 'jour' }}</strong>
          </p>

          <!-- Toggles propres synchronisés -->
          <div class="options-toggles">
            <div class="toggle-ligne">
              <div>
                <strong>J'ai une carte membre CapAventure</strong>
                <p class="texte-petit">Réduction de -10 % et caution offerte</p>
              </div>
              <button
                type="button"
                role="switch"
                class="toggle-switch"
                :class="{ actif: abonneClub }"
                :aria-checked="abonneClub"
                aria-label="Activer ma carte membre CapAventure"
                @click="$emit('toggle-membre')"
              >
                <span class="toggle-curseur"></span>
              </button>
            </div>

            <div class="toggle-ligne">
              <div>
                <strong>Assurance casse et incidents (+15 %)</strong>
                <p class="texte-petit">Couverture complète en cas de dommage matériel</p>
              </div>
              <button
                type="button"
                role="switch"
                class="toggle-switch"
                :class="{ actif: assuranceCasse }"
                :aria-checked="assuranceCasse"
                aria-label="Activer l'assurance casse"
                @click="assuranceCasse = !assuranceCasse"
              >
                <span class="toggle-curseur"></span>
              </button>
            </div>
          </div>

          <div class="actions">
            <button type="button" class="bouton bouton-secondaire bouton-pill" @click="afficherReglement = !afficherReglement">
              {{ afficherReglement ? 'Masquer' : 'Afficher' }} les règles de sécurité
            </button>
          </div>

          <ul v-show="afficherReglement" class="regles">
            <li v-for="regle in reglesSecurite" :key="regle">{{ regle }}</li>
          </ul>
        </section>
      </div>

      <!-- Colonne droite sticky : Devis détaillé en tableau -->
      <aside class="panier-colonne-droite">
        <section class="carte carte-moderne carte-devis-sticky">
          <h2>Devis détaillé</h2>

          <div class="tableau-conteneur" style="margin-bottom: 1rem">
            <table class="tableau">
              <thead>
                <tr>
                  <th>Pack</th>
                  <th>Détail</th>
                  <th style="text-align: right">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="ligne in lignes" :key="ligne.id">
                  <td>
                    <strong>{{ ligne.packTitre }}</strong>
                    <div class="texte-petit">{{ ligne.nom }}</div>
                  </td>
                  <td class="texte-petit">
                    {{ ligne.prixJour }} DT × {{ ligne.quantite }} × {{ nombreJours }}j
                  </td>
                  <td style="text-align: right; white-space: nowrap">
                    <strong>{{ (ligne.prixJour * ligne.quantite * nombreJours).toFixed(2) }} DT</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="devis-recap-lignes">
            <div class="devis-ligne">
              <span>Sous-total location</span>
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

          <RouterLink
            v-if="datesValides"
            :to="{
              name: 'reservation',
              query: {
                debut: dateDebut,
                fin: dateFin,
                assurance: assuranceCasse ? '1' : '0',
              },
            }"
            class="bouton bouton-pill bouton-pleine-largeur"
            style="margin-top: 1.25rem"
          >
            Passer à la réservation →
          </RouterLink>
          <button
            v-else
            type="button"
            class="bouton bouton-pill bouton-pleine-largeur"
            style="margin-top: 1.25rem"
            disabled
          >
            Corrigez les dates pour continuer
          </button>
        </section>
      </aside>
    </div>
  </section>
</template>
