<script>
import PackCard from '@/components/PackCard.vue'

export default {
  name: 'PacksView',
  components: {
    PackCard,
  },
  inheritAttrs: false,
  props: {
    packs: {
      type: Array,
      required: true,
    },
    reviews: {
      type: Array,
      default() {
        return []
      },
    },
  },
  data() {
    return {
      recherche: '',
      categorieActive: 'Tous',
      categories: ['Tous', 'Montagne', 'Mer', 'Désert'],
      prixMax: 0,
      seulementPromo: false,
      tri: 'pertinence',
      menuTarifOuvert: false,
      menuTriOuvert: false,
      optionsTarif: [
        { valeur: 0, libelle: 'Tous les tarifs' },
        { valeur: 60, libelle: "Jusqu'à 60 DT / jour" },
        { valeur: 75, libelle: "Jusqu'à 75 DT / jour" },
        { valeur: 90, libelle: "Jusqu'à 90 DT / jour" },
      ],
      optionsTri: [
        { valeur: 'pertinence', libelle: 'Pertinence' },
        { valeur: 'prix-asc', libelle: 'Prix croissant' },
        { valeur: 'prix-desc', libelle: 'Prix décroissant' },
        { valeur: 'nom-az', libelle: 'Nom A-Z' },
      ],
    }
  },
  // Ferme les menus déroulants au clic à l'extérieur ou avec la touche Échap
  mounted() {
    window.addEventListener('click', this.fermerMenusSurClic)
    window.addEventListener('keydown', this.fermerMenusSurEchap)
  },
  beforeUnmount() {
    window.removeEventListener('click', this.fermerMenusSurClic)
    window.removeEventListener('keydown', this.fermerMenusSurEchap)
  },
  methods: {
    nombreParCategorie(categorie) {
      if (categorie === 'Tous') {
        return this.packs.length
      }
      return this.packs.filter((p) => p.categorie === categorie).length
    },
    basculerMenuTarif() {
      this.menuTriOuvert = false
      this.menuTarifOuvert = !this.menuTarifOuvert
    },
    basculerMenuTri() {
      this.menuTarifOuvert = false
      this.menuTriOuvert = !this.menuTriOuvert
    },
    choisirTarif(valeur) {
      this.prixMax = valeur
      this.menuTarifOuvert = false
    },
    choisirTri(valeur) {
      this.tri = valeur
      this.menuTriOuvert = false
    },
    fermerMenusSurClic(event) {
      if (!event.target.closest('.dropdown-custom')) {
        this.menuTarifOuvert = false
        this.menuTriOuvert = false
      }
    },
    fermerMenusSurEchap(event) {
      if (event.key === 'Escape') {
        this.menuTarifOuvert = false
        this.menuTriOuvert = false
      }
    },
    reinitialiserFiltres() {
      this.recherche = ''
      this.categorieActive = 'Tous'
      this.prixMax = 0
      this.seulementPromo = false
      this.tri = 'pertinence'
      this.menuTarifOuvert = false
      this.menuTriOuvert = false
    },
  },
  computed: {
    libelleTarifActif() {
      const option = this.optionsTarif.find((o) => o.valeur === this.prixMax)
      return option ? option.libelle : 'Tous les tarifs'
    },
    libelleTriActif() {
      const option = this.optionsTri.find((o) => o.valeur === this.tri)
      return option ? 'Tri : ' + option.libelle : 'Tri : Pertinence'
    },
    // Filtre puis trie une copie du tableau d'origine pour ne jamais le muter
    packsFiltres() {
      const motCle = this.recherche.trim().toLowerCase()

      const filtres = this.packs.filter((p) => {
        const correspondTexte =
          p.titre.toLowerCase().includes(motCle) || p.description.toLowerCase().includes(motCle)
        const correspondCategorie =
          this.categorieActive === 'Tous' || p.categorie === this.categorieActive
        const correspondPrix = this.prixMax === 0 || p.prixJour <= this.prixMax
        const correspondPromo = !this.seulementPromo || p.enPromotion

        return correspondTexte && correspondCategorie && correspondPrix && correspondPromo
      })

      const copie = [...filtres]

      if (this.tri === 'prix-asc') {
        copie.sort((a, b) => a.prixJour - b.prixJour)
      } else if (this.tri === 'prix-desc') {
        copie.sort((a, b) => b.prixJour - a.prixJour)
      } else if (this.tri === 'nom-az') {
        copie.sort((a, b) => a.titre.localeCompare(b.titre, 'fr'))
      }

      return copie
    },
  },
}
</script>

<template>
  <section class="section">
    <div class="section-entete entete-avec-action">
      <div>
        <h1>Nos packs d'aventure</h1>
        <p class="texte-doux">
          {{ packsFiltres.length }} {{ packsFiltres.length > 1 ? 'résultats' : 'résultat' }}
          sur {{ packs.length }} packs disponibles
        </p>
      </div>
      <button
        v-if="recherche || categorieActive !== 'Tous' || prixMax !== 0 || seulementPromo || tri !== 'pertinence'"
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
            placeholder="Rechercher un pack (ex: Kayak, Désert, Zaghouan)..."
            aria-label="Rechercher un pack"
          />
        </div>

        <div class="filtres-selects">
          <!-- Menu déroulant personnalisé : Tarif -->
          <div class="dropdown-custom">
            <button
              type="button"
              class="dropdown-bouton"
              :class="{ actif: prixMax !== 0, ouvert: menuTarifOuvert }"
              :aria-expanded="menuTarifOuvert"
              aria-haspopup="listbox"
              @click.stop="basculerMenuTarif"
            >
              <span>{{ libelleTarifActif }}</span>
              <svg class="dropdown-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <Transition name="dropdown-pop">
              <ul v-if="menuTarifOuvert" class="dropdown-liste" role="listbox" aria-label="Budget maximum par jour">
                <li
                  v-for="opt in optionsTarif"
                  :key="opt.valeur"
                  role="option"
                  :aria-selected="prixMax === opt.valeur"
                >
                  <button
                    type="button"
                    class="dropdown-option"
                    :class="{ selectionne: prixMax === opt.valeur }"
                    @click="choisirTarif(opt.valeur)"
                  >
                    <span>{{ opt.libelle }}</span>
                    <span v-if="prixMax === opt.valeur" class="dropdown-check" aria-hidden="true">✓</span>
                  </button>
                </li>
              </ul>
            </Transition>
          </div>

          <!-- Menu déroulant personnalisé : Tri -->
          <div class="dropdown-custom">
            <button
              type="button"
              class="dropdown-bouton"
              :class="{ actif: tri !== 'pertinence', ouvert: menuTriOuvert }"
              :aria-expanded="menuTriOuvert"
              aria-haspopup="listbox"
              @click.stop="basculerMenuTri"
            >
              <span>{{ libelleTriActif }}</span>
              <svg class="dropdown-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <Transition name="dropdown-pop">
              <ul v-if="menuTriOuvert" class="dropdown-liste" role="listbox" aria-label="Trier les packs">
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
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="chip-filtre"
          :class="{ actif: categorieActive === cat }"
          @click="categorieActive = cat"
        >
          {{ cat }} ({{ nombreParCategorie(cat) }})
        </button>

        <span class="filtres-separateur" aria-hidden="true"></span>

        <label class="chip-filtre chip-promo" :class="{ actif: seulementPromo }">
          <input type="checkbox" v-model="seulementPromo" class="sr-only-check" />
          Promotions seulement
        </label>
      </div>
    </div>

    <div v-if="packsFiltres.length === 0" class="etat-vide">
      <p>Aucun pack ne correspond à vos critères actuels.</p>
      <button type="button" class="bouton bouton-pill" @click="reinitialiserFiltres">
        Réinitialiser les filtres
      </button>
    </div>

    <div v-else class="grille">
      <PackCard v-for="pack in packsFiltres" :key="pack.id" :pack="pack" :reviews="reviews" />
    </div>
  </section>
</template>
