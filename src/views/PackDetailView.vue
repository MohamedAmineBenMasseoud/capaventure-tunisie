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
      return this.abonneClub ? 'Offerte (membre du club)' : '250 DT'
    },
  },
}
</script>

<template>
  <section v-if="pack" class="section detail">
    <div class="detail-image">
      <div class="cadre" :class="{ 'out-of-stock': disponibilite === 0 }">
        <img :src="image" :alt="titreComplet" width="800" height="520" @error="imageParDefaut" />
      </div>
      <a :href="pack.lienGuide" target="_blank" rel="noopener noreferrer" class="bouton bouton-lien">
        Consulter le guide d'utilisation
      </a>
    </div>

    <div class="detail-info carte">
      <div class="section-entete">
        <span v-if="pack.enPromotion" class="badge badge-promo">PACK EN PROMO</span>
        <h2>{{ titreComplet }}</h2>
        <p class="texte-doux">{{ pack.description }}</p>
      </div>

      <p v-if="disponibilite > 10" class="ok">Places disponibles : {{ disponibilite }}</p>
      <p v-else-if="disponibilite > 0" class="warn">Dernières places : {{ disponibilite }}</p>
      <p v-else class="rupture">Complet</p>

      <p><strong>Caution :</strong> {{ caution }}</p>

      <div class="champ">
        <h3>Équipements inclus</h3>
        <PackFeatures :equipements="pack.equipements" />
      </div>

      <div class="champ">
        <h3>Variantes</h3>
        <div class="pastilles">
          <div
            v-for="(variante, index) in pack.variantes"
            :key="variante.id"
            class="pastille"
            :class="{ active: index === indexVariante }"
            :style="{ backgroundColor: variante.couleur }"
            :title="variante.nom"
            @mouseover="choisirVariante(index)"
          ></div>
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
        <button class="bouton" :disabled="disponibilite === 0" @click="reserver">Réserver ce pack</button>
        <button class="bouton secondaire" @click="annuler">Annuler la réservation</button>
      </div>
    </div>
  </section>

  <section v-else class="section etat-vide">
    <h2>Pack introuvable</h2>
    <p>Le pack demandé n'existe pas ou n'est plus disponible.</p>
    <RouterLink to="/packs" class="bouton">Retour aux packs</RouterLink>
  </section>
</template>
