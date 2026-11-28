<script>
import GearCard from '@/components/GearCard.vue'

export default {
  name: 'InventoryView',
  components: {
    GearCard,
  },
  inheritAttrs: false,
  props: {
    inventaire: {
      type: Array,
      required: true,
    },
    panier: {
      type: Array,
      default() {
        return []
      },
    },
  },
  emits: ['increase-stock', 'decrease-stock', 'remove-item', 'reserve-pack'],
  data() {
    return {
      recherche: '',
      filtreStatut: 'Tous',
      statuts: ['Tous', 'En stock', 'Stock faible', 'Rupture'],
      tri: 'pertinence',
      menuTriOuvert: false,
      optionsTri: [
        { valeur: 'pertinence', libelle: 'Pertinence' },
        { valeur: 'prix-asc', libelle: 'Prix croissant' },
        { valeur: 'prix-desc', libelle: 'Prix décroissant' },
        { valeur: 'stock-desc', libelle: 'Stock disponible' },
        { valeur: 'nom-az', libelle: 'Nom A-Z' },
      ],
    }
  },
  // Ferme le menu de tri au clic à l'extérieur ou avec la touche Échap
  mounted() {
    window.addEventListener('click', this.fermerMenuSurClic)
    window.addEventListener('keydown', this.fermerMenuSurEchap)
  },
  beforeUnmount() {
    window.removeEventListener('click', this.fermerMenuSurClic)
    window.removeEventListener('keydown', this.fermerMenuSurEchap)
  },
  methods: {
    nombreParStatut(statut) {
      if (statut === 'Tous') {
        return this.inventaire.length
      }
      if (statut === 'En stock') {
        return this.inventaire.filter((a) => a.stock > 3).length
      }
      if (statut === 'Stock faible') {
        return this.inventaire.filter((a) => a.stock > 0 && a.stock <= 3).length
      }
      return this.inventaire.filter((a) => a.stock === 0).length
    },
    choisirTri(valeur) {
      this.tri = valeur
      this.menuTriOuvert = false
    },
    fermerMenuSurClic(event) {
      if (!event.target.closest('.dropdown-custom')) {
        this.menuTriOuvert = false
      }
    },
    fermerMenuSurEchap(event) {
      if (event.key === 'Escape') {
        this.menuTriOuvert = false
      }
    },
    reinitialiserFiltres() {
      this.recherche = ''
      this.filtreStatut = 'Tous'
      this.tri = 'pertinence'
      this.menuTriOuvert = false
    },
    classePoint(statut) {
      if (statut === 'En stock') return 'ok'
      if (statut === 'Stock faible') return 'faible'
      if (statut === 'Rupture') return 'rupture'
      return ''
    },
    quantiteDansPanier(id) {
      return this.panier.filter((itemId) => itemId === id).length
    },
  },
  computed: {
    libelleTriActif() {
      const option = this.optionsTri.find((o) => o.valeur === this.tri)
      return option ? 'Tri : ' + option.libelle : 'Tri : Pertinence'
    },
    inventaireFiltre() {
      const motCle = this.recherche.trim().toLowerCase()

      const filtres = this.inventaire.filter((a) => {
        const correspondNom = a.equipement.toLowerCase().includes(motCle)
        if (!correspondNom) {
          return false
        }
        if (this.filtreStatut === 'En stock') {
          return a.stock > 3
        }
        if (this.filtreStatut === 'Stock faible') {
          return a.stock > 0 && a.stock <= 3
        }
        if (this.filtreStatut === 'Rupture') {
          return a.stock === 0
        }
        return true
      })

      const copie = [...filtres]

      if (this.tri === 'prix-asc') {
        copie.sort((a, b) => a.prixJour - b.prixJour)
      } else if (this.tri === 'prix-desc') {
        copie.sort((a, b) => b.prixJour - a.prixJour)
      } else if (this.tri === 'stock-desc') {
        copie.sort((a, b) => b.stock - a.stock)
      } else if (this.tri === 'nom-az') {
        copie.sort((a, b) => a.equipement.localeCompare(b.equipement, 'fr'))
      }

      return copie
    },
    totalUnites() {
      return this.inventaire.reduce((total, a) => total + a.stock, 0)
    },
    referencesDisponibles() {
      return this.inventaire.filter((a) => a.stock > 0).length
    },
    valeurTotale() {
      return this.inventaire.reduce((total, a) => total + a.prixJour * a.stock, 0)
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete entete-avec-action">
      <div>
        <h1>Catalogue d'équipement</h1>
        <p class="texte-doux">
          {{ inventaireFiltre.length }} {{ inventaireFiltre.length > 1 ? 'articles affichés' : 'article affiché' }}
          sur {{ inventaire.length }} références
        </p>
      </div>
      <button
        v-if="recherche || filtreStatut !== 'Tous' || tri !== 'pertinence'"
        type="button"
        class="bouton bouton-secondaire bouton-pill"
        @click="reinitialiserFiltres"
      >
        Réinitialiser les filtres
      </button>
    </div>

    <div class="filtres-modernes filtres-toolbar-carte">
      <div class="filtres-haut">
        <div class="recherche-pill">
          <svg class="recherche-icone" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            class="recherche-champ"
            v-model="recherche"
            placeholder="Rechercher un équipement (ex: Tente, Réchaud, Lampe)..."
            aria-label="Rechercher un équipement"
          />
        </div>

        <div class="filtres-selects">
          <div class="dropdown-custom">
            <button
              type="button"
              class="dropdown-bouton"
              :class="{ actif: tri !== 'pertinence', ouvert: menuTriOuvert }"
              :aria-expanded="menuTriOuvert"
              aria-haspopup="listbox"
              @click.stop="menuTriOuvert = !menuTriOuvert"
            >
              <span>{{ libelleTriActif }}</span>
              <svg class="dropdown-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <Transition name="dropdown-pop">
              <ul v-if="menuTriOuvert" class="dropdown-liste" role="listbox" aria-label="Trier l'équipement">
                <li
                  v-for="opt in optionsTri"
                  :key="opt.valeur"
                  role="option"
                  :aria-selected="tri === opt.valeur"
                >
                  <button
                    type="button"
                    class="dropdown-option"
                    :class="{ selectionne: tri === opt.valeur }"
                    @click="choisirTri(opt.valeur)"
                  >
                    <span>{{ opt.libelle }}</span>
                    <span v-if="tri === opt.valeur" class="dropdown-check" aria-hidden="true">✓</span>
                  </button>
                </li>
              </ul>
            </Transition>
          </div>
        </div>
      </div>

      <div class="chips-filtres">
        <button
          v-for="statut in statuts"
          :key="statut"
          type="button"
          class="chip-filtre"
          :class="{ actif: filtreStatut === statut, 'chip-rupture': statut === 'Rupture' }"
          @click="filtreStatut = statut"
        >
          <span v-if="statut !== 'Tous'" class="filtre-point" :class="classePoint(statut)" aria-hidden="true"></span>
          {{ statut }} ({{ nombreParStatut(statut) }})
        </button>
      </div>
    </div>

    <div v-if="inventaire.length === 0" class="etat-vide">
      <p>Aucun équipement disponible dans le catalogue.</p>
    </div>

    <div v-else-if="inventaireFiltre.length === 0" class="etat-vide">
      <p>Aucun équipement ne correspond à votre recherche.</p>
      <button type="button" class="bouton bouton-pill" @click="reinitialiserFiltres">
        Réinitialiser les filtres
      </button>
    </div>

    <div v-else class="grille">
      <GearCard
        v-for="article in inventaireFiltre"
        :key="article.id"
        :article="article"
        :quantite-panier="quantiteDansPanier(article.id)"
        @increase-stock="$emit('increase-stock', $event)"
        @decrease-stock="$emit('decrease-stock', $event)"
        @remove-item="$emit('remove-item', $event)"
        @add-to-cart="$emit('reserve-pack', $event)"
      />
    </div>

    <div class="carte carte-resume-inventaire">
      <div class="resume-kpi">
        <span class="resume-kpi-valeur">{{ totalUnites }} unités</span>
        <span class="texte-petit">Total en stock</span>
      </div>
      <div class="resume-kpi">
        <span class="resume-kpi-valeur">{{ referencesDisponibles }} / {{ inventaire.length }}</span>
        <span class="texte-petit">Références disponibles</span>
      </div>
      <div class="resume-kpi">
        <span class="resume-kpi-valeur ok">{{ valeurTotale }} DT / jour</span>
        <span class="texte-petit">Valeur locative totale</span>
      </div>
    </div>
  </section>
</template>
