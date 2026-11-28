<script>
import PackFeatures from '@/components/PackFeatures.vue'

export default {
  name: 'PackDetailView',
  components: {
    PackFeatures,
  },
  inheritAttrs: false,
  props: {
    id: {
      type: String,
      required: true,
    },
    packs: {
      type: Array,
      required: true,
    },
    abonneClub: {
      type: Boolean,
      required: true,
    },
  },
  emits: ['reserve-pack', 'cancel-pack'],
  data() {
    return {
      indexVariante: 0,
      tailleChoisie: '',
    }
  },
  methods: {
    choisirVariante(index) {
      this.indexVariante = index
    },
    reserver() {
      this.$emit('reserve-pack', this.variante.id)
    },
    annuler() {
      this.$emit('cancel-pack', this.variante.id)
    },
    imageParDefaut(event) {
      if (!event.target.src.includes('placeholder.svg')) {
        event.target.src = '/images/placeholder.svg'
      }
    },
  },
  computed: {
    pack() {
      return this.packs.find((p) => p.id === Number(this.id))
    },
    variante() {
      return this.pack.variantes[this.indexVariante]
    },
    titreComplet() {
      return this.pack.titre + ' - ' + this.variante.nom
    },
    image() {
      return this.variante.image
    },
    disponibilite() {
      return this.variante.places
    },
    caution() {
      return this.abonneClub ? 'Offerte (membre)' : '250 DT'
    },
  },
}
</script>

<template>
  <section v-if="pack" class="section detail">
    <div class="detail-image">
      <div class="cadre cadre-immersif" :class="{ 'out-of-stock': disponibilite === 0 }">
        <RouterLink to="/packs" class="bouton-retour-flottant" aria-label="Retour aux packs">
          ← Packs
        </RouterLink>

        <img :src="image" :alt="titreComplet" width="800" height="520" @error="imageParDefaut" />

        <div class="miniatures-flottantes" aria-label="Aperçu des variantes">
          <button
            v-for="(v, index) in pack.variantes"
            :key="v.id"
            type="button"
            class="miniature-btn"
            :class="{ active: index === indexVariante }"
            :aria-label="'Voir variante ' + v.nom"
            @click="choisirVariante(index)"
            @mouseover="choisirVariante(index)"
          >
            <img :src="v.image" :alt="v.nom" width="80" height="52" @error="imageParDefaut" />
          </button>
        </div>
      </div>

      <a :href="pack.lienGuide" target="_blank" rel="noopener noreferrer" class="bouton bouton-lien">
        Consulter le guide d'utilisation →
      </a>
    </div>

    <div class="detail-info carte carte-moderne">
      <div class="section-entete">
        <span v-if="pack.enPromotion" class="badge badge-promo">PACK EN PROMO</span>
        <h2>{{ pack.titre }}</h2>
        <p class="texte-doux">{{ variante.nom }} — {{ pack.description }}</p>
      </div>

      <div class="carte-confiance">
        <div class="confiance-bloc">
          <span v-if="disponibilite > 10" class="confiance-valeur ok">{{ disponibilite }}</span>
          <span v-else-if="disponibilite > 0" class="confiance-valeur warn">{{ disponibilite }}</span>
          <span v-else class="confiance-valeur rupture">0</span>
          <span class="confiance-label">Places</span>
        </div>
        <div class="confiance-bloc">
          <span class="confiance-valeur">{{ caution }}</span>
          <span class="confiance-label">Caution</span>
        </div>
        <div class="confiance-bloc">
          <span class="confiance-valeur">{{ pack.equipements.length }}</span>
          <span class="confiance-label">Équipements</span>
        </div>
      </div>

      <div class="champ">
        <h3>Équipements inclus</h3>
        <PackFeatures :equipements="pack.equipements" />
      </div>

      <div class="champ">
        <h3>Variante choisie : {{ variante.nom }}</h3>
        <div class="pastilles">
          <button
            v-for="(v, index) in pack.variantes"
            :key="v.id"
            type="button"
            class="pastille"
            :class="{ active: index === indexVariante }"
            :style="{ backgroundColor: v.couleur }"
            :title="v.nom"
            :aria-label="'Variante ' + v.nom"
            @click="choisirVariante(index)"
            @mouseover="choisirVariante(index)"
          ></button>
        </div>
      </div>

      <div class="champ">
        <label for="taille-pack" class="champ-label">Taille</label>
        <select id="taille-pack" class="champ-controle" v-model="tailleChoisie">
          <option value="" disabled>Choisir une taille</option>
          <option v-for="taille in pack.tailles" :key="taille">{{ taille }}</option>
        </select>
      </div>

      <div class="actions">
        <button class="bouton bouton-pill" :disabled="disponibilite === 0" @click="reserver">
          Réserver ce pack
        </button>
        <button class="bouton secondaire bouton-pill" @click="annuler">Annuler la réservation</button>
      </div>
    </div>
  </section>

  <section v-else class="section etat-vide">
    <h2>Pack introuvable</h2>
    <p>Le pack demandé n'existe pas ou n'est plus disponible.</p>
    <RouterLink to="/packs" class="bouton bouton-pill">Retour aux packs</RouterLink>
  </section>
</template>
