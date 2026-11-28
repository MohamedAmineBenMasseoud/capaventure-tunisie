<script>
export default {
  name: 'GearCard',
  props: {
    article: {
      type: Object,
      required: true,
    },
    quantitePanier: {
      type: Number,
      default: 0,
    },
  },
  emits: ['increase-stock', 'decrease-stock', 'remove-item', 'add-to-cart'],
  computed: {
    classeStatut() {
      if (this.article.stock === 0) {
        return 'rupture'
      }
      if (this.article.stock <= 3) {
        return 'faible'
      }
      return 'ok'
    },
    libelleStatut() {
      if (this.article.stock === 0) {
        return 'Rupture temporaire'
      }
      return this.article.stock + ' en stock'
    },
    typeIcone() {
      const nom = this.article.equipement.toLowerCase()
      if (nom.includes('tente')) return 'tente'
      if (nom.includes('harnais') || nom.includes('baudrier')) return 'harnais'
      if (nom.includes('réchaud')) return 'rechaud'
      if (nom.includes('sac à dos')) return 'sac'
      if (nom.includes('bâton')) return 'batons'
      if (nom.includes('couchage')) return 'duvet'
      if (nom.includes('glacière')) return 'glaciere'
      return 'lampe'
    },
  },
  methods: {
    increaseStock() {
      this.$emit('increase-stock', this.article.id)
    },
    decreaseStock() {
      this.$emit('decrease-stock', this.article.id)
    },
    removeItem() {
      this.$emit('remove-item', this.article.id)
    },
    addToCart() {
      this.$emit('add-to-cart', this.article.id)
    },
  },
}
</script>

<template>
  <article class="carte gear-card">
    <div class="gear-card-entete">
      <div class="pilier-icone gear-icone" :class="classeStatut" aria-hidden="true">
        <svg v-if="typeIcone === 'tente'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 20h20L12 4 2 20z" />
          <path d="M9 20l3-6 3 6" />
        </svg>
        <svg v-else-if="typeIcone === 'harnais'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <rect x="7" y="3" width="10" height="18" rx="5" />
          <line x1="7" y1="12" x2="17" y2="12" />
        </svg>
        <svg v-else-if="typeIcone === 'rechaud'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3c2 2.5 3 4.5 3 6.5a3 3 0 1 1-6 0c0-2 1-4 3-6.5z" />
          <path d="M6 16h12" />
          <path d="M8 20l2-4m6 4l-2-4" />
        </svg>
        <svg v-else-if="typeIcone === 'sac'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 6V4.5a3 3 0 0 1 6 0V6" />
          <rect x="4" y="6" width="16" height="14" rx="4" />
          <path d="M8 11h8" />
        </svg>
        <svg v-else-if="typeIcone === 'batons'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <line x1="7" y1="3" x2="5" y2="21" />
          <line x1="17" y1="3" x2="19" y2="21" />
          <line x1="4" y1="18" x2="7" y2="18" />
          <line x1="17" y1="18" x2="20" y2="18" />
        </svg>
        <svg v-else-if="typeIcone === 'duvet'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <rect x="5" y="3" width="14" height="18" rx="7" />
          <path d="M8 9h8" />
        </svg>
        <svg v-else-if="typeIcone === 'glaciere'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a4 4 0 0 1 8 0v2" />
          <line x1="3" y1="11" x2="21" y2="11" />
        </svg>
        <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
        </svg>
      </div>

      <span class="gear-statut-pill" :class="classeStatut">
        <span class="statut-point" aria-hidden="true"></span>
        {{ libelleStatut }}
      </span>
    </div>

    <div class="carte-corps gear-corps">
      <h3>{{ article.equipement }}</h3>
      <p class="gear-prix">
        <strong>{{ article.prixJour }} DT</strong> <span class="texte-petit">/ jour</span>
      </p>
    </div>

    <div class="gear-card-pied-bloc">
      <button
        type="button"
        class="bouton bouton-pill bouton-pleine-largeur"
        :disabled="article.stock === 0 || quantitePanier >= article.stock"
        @click="addToCart"
      >
        <template v-if="article.stock === 0">Indisponible</template>
        <template v-else-if="quantitePanier >= article.stock">Stock max dans le panier ({{ quantitePanier }})</template>
        <template v-else-if="quantitePanier > 0">Ajouter encore ({{ quantitePanier }} au panier)</template>
        <template v-else>Ajouter au panier</template>
      </button>

      <div class="gear-card-pied">
        <div class="stepper-pill" role="group" :aria-label="'Quantité en stock pour ' + article.equipement">
          <button
            type="button"
            class="stepper-btn"
            :disabled="article.stock === 0"
            aria-label="Diminuer le stock"
            @click="decreaseStock"
          >
            −
          </button>
          <span class="stepper-valeur">{{ article.stock }}</span>
          <button
            type="button"
            class="stepper-btn"
            aria-label="Augmenter le stock"
            @click="increaseStock"
          >
            +
          </button>
        </div>

        <button type="button" class="bouton-supprimer-doux" @click="removeItem">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
          <span>Supprimer</span>
        </button>
      </div>
    </div>
  </article>
</template>
