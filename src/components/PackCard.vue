<script>
export default {
  name: 'PackCard',
  props: {
    pack: {
      type: Object,
      required: true,
    },
  },
  computed: {
    placesTotales() {
      return this.pack.variantes.reduce((total, v) => total + v.places, 0)
    },
  },
  methods: {
    imageParDefaut(event) {
      if (!event.target.src.includes('placeholder.svg')) {
        event.target.src = '/images/placeholder.svg'
      }
    },
  },
}
</script>

<template>
  <article class="carte pack-card" :class="{ complet: placesTotales === 0 }">
    <div class="carte-media">
      <img
        :src="pack.variantes[0].image"
        :alt="pack.titre + ' — matériel de location CapAventure'"
        width="800"
        height="520"
        loading="lazy"
        @error="imageParDefaut"
      />
      <span v-if="pack.enPromotion" class="promo-badge">Promo</span>
      <span v-else-if="placesTotales === 0" class="badge badge-complet badge-flottant">Complet</span>
    </div>

    <div class="carte-corps">
      <h3>{{ pack.titre }}</h3>
      <p class="texte-doux texte-resume">{{ pack.description }}</p>

      <div class="carte-stats">
        <div class="stat-item">
          <span class="stat-valeur" :class="placesTotales > 10 ? 'ok' : placesTotales > 0 ? 'warn' : 'rupture'">
            {{ placesTotales }}
          </span>
          <span class="stat-label">{{ placesTotales > 1 ? 'Places' : 'Place' }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-valeur">{{ pack.variantes.length }}</span>
          <span class="stat-label">{{ pack.variantes.length > 1 ? 'Variantes' : 'Variante' }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-valeur">{{ pack.equipements.length }}</span>
          <span class="stat-label">Inclus</span>
        </div>
      </div>
    </div>

    <div class="carte-pied">
      <RouterLink :to="{ name: 'pack', params: { id: pack.id } }" class="bouton bouton-pill">
        Voir le pack
      </RouterLink>
    </div>
  </article>
</template>
