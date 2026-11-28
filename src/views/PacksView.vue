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
    }
  },
  methods: {
    nombreParCategorie(categorie) {
      if (categorie === 'Tous') {
        return this.packs.length
      }
      return this.packs.filter((p) => p.categorie === categorie).length
    },
    reinitialiserFiltres() {
      this.recherche = ''
      this.categorieActive = 'Tous'
      this.prixMax = 0
      this.seulementPromo = false
      this.tri = 'pertinence'
    },
  },
  computed: {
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
  <nav class="fil-ariane" aria-label="Fil d'Ariane">
    <RouterLink to="/">Accueil</RouterLink>
    <span aria-hidden="true">/</span>
    <span aria-current="page">Packs</span>
  </nav>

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
          <select class="champ-controle select-pilule" v-model.number="prixMax" aria-label="Budget maximum par jour">
            <option :value="0">Tous les tarifs</option>
            <option :value="60">Jusqu'à 60 DT / jour</option>
            <option :value="75">Jusqu'à 75 DT / jour</option>
            <option :value="90">Jusqu'à 90 DT / jour</option>
          </select>

          <select class="champ-controle select-pilule" v-model="tri" aria-label="Trier les packs">
            <option value="pertinence">Tri : Pertinence</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
            <option value="nom-az">Nom A-Z</option>
          </select>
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
