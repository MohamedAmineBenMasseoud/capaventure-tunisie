<script>
import { cheminAsset } from '@/utils/assets'

export default {
  name: 'PackCard',
  props: {
    pack: {
      type: Object,
      required: true,
    },
    reviews: {
      type: Array,
      default() {
        return []
      },
    },
  },
  computed: {
    placesTotales() {
      return this.pack.variantes.reduce((total, v) => total + v.places, 0)
    },
    avisPack() {
      return this.reviews.filter((r) => r.packId === this.pack.id)
    },
    noteMoyenne() {
      if (this.avisPack.length === 0) {
        return null
      }
      const somme = this.avisPack.reduce((total, r) => total + r.note, 0)
      return (somme / this.avisPack.length).toFixed(1)
    },
  },
  methods: {
    imageParDefaut(event) {
      if (!event.target.src.includes('placeholder.svg')) {
        event.target.src = cheminAsset('images/placeholder.svg')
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
      <span v-if="pack.enPromotion" class="badge badge-promo-terracotta badge-flottant">PROMO</span>
      <span v-else-if="placesTotales === 0" class="badge badge-complet badge-flottant">Complet</span>
    </div>

    <div class="carte-corps">
      <div class="pack-meta-ligne">
        <span class="badge badge-categorie">{{ pack.categorie }}</span>
        <span class="texte-petit">{{ pack.niveau }} · {{ pack.duree }}</span>
      </div>

      <h3>{{ pack.titre }}</h3>
      <p class="texte-doux texte-resume">{{ pack.description }}</p>

      <div class="pack-bas-infos">
        <div class="pack-prix-note">
          <p class="pack-prix">
            À partir de
            <span v-if="pack.enPromotion && pack.prixOriginal" class="prix-barre">{{ pack.prixOriginal }} DT</span>
            <strong>{{ pack.prixJour }} DT</strong> <span class="texte-petit">/ jour</span>
          </p>
          <p v-if="noteMoyenne !== null" class="pack-note" :aria-label="'Note ' + noteMoyenne + ' sur 5'">
            <span class="etoile" aria-hidden="true">★</span> {{ noteMoyenne }} ({{ avisPack.length }})
          </p>
        </div>

        <div class="carte-stats">
          <div class="stat-item">
            <span class="stat-valeur" :class="placesTotales > 10 ? 'ok' : placesTotales > 0 ? 'warn' : 'rupture'">
              <span v-if="placesTotales > 0 && placesTotales <= 10" class="point-alerte" aria-hidden="true"></span>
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
    </div>

    <div class="carte-pied">
      <RouterLink :to="{ name: 'pack', params: { id: pack.id } }" class="bouton bouton-pill">
        {{ placesTotales === 0 ? 'Voir les détails →' : 'Voir le pack →' }}
      </RouterLink>
    </div>
  </article>
</template>
