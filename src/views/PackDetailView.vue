<script>
import PackCard from '@/components/PackCard.vue'
import PackFeatures from '@/components/PackFeatures.vue'
import ReviewForm from '@/components/ReviewForm.vue'
import ReviewList from '@/components/ReviewList.vue'
import { cheminAsset } from '@/utils/assets'

export default {
  name: 'PackDetailView',
  components: {
    PackCard,
    PackFeatures,
    ReviewForm,
    ReviewList,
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
    reviews: {
      type: Array,
      default() {
        return []
      },
    },
  },
  emits: ['reserve-pack', 'cancel-pack', 'add-review'],
  data() {
    return {
      indexVariante: 0,
      tailleChoisie: '',
      erreurTaille: '',
      ongletActif: 'description',
    }
  },
  watch: {
    // Réinitialise les sélections locales quand l'utilisateur navigue vers un pack similaire
    id() {
      this.indexVariante = 0
      this.tailleChoisie = ''
      this.erreurTaille = ''
      this.ongletActif = 'description'
    },
  },
  methods: {
    choisirVariante(index) {
      this.indexVariante = index
    },
    reserver() {
      if (this.tailleChoisie === '') {
        this.erreurTaille = 'Veuillez choisir une taille avant de réserver ce pack.'
        return
      }
      this.erreurTaille = ''
      this.$emit('reserve-pack', this.variante.id)
    },
    annuler() {
      this.$emit('cancel-pack', this.variante.id)
    },
    envoyerAvisPack(review) {
      this.$emit('add-review', {
        ...review,
        packId: this.pack.id,
      })
    },
    imageParDefaut(event) {
      if (!event.target.src.includes('placeholder.svg')) {
        event.target.src = cheminAsset('images/placeholder.svg')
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
    avisDuPack() {
      if (!this.pack) {
        return []
      }
      return this.reviews.filter((r) => r.packId === this.pack.id)
    },
    packsSimilaires() {
      if (!this.pack) {
        return []
      }
      return this.packs
        .filter((p) => p.categorie === this.pack.categorie && p.id !== this.pack.id)
        .slice(0, 3)
    },
  },
}
</script>

<template>
  <div class="vue-racine">
  <template v-if="pack">
    <nav class="fil-ariane" aria-label="Fil d'Ariane">
      <RouterLink to="/">Accueil</RouterLink>
      <span aria-hidden="true">/</span>
      <RouterLink to="/packs">Packs</RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ pack.titre }}</span>
    </nav>

    <section class="section detail">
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
          <div class="pack-meta-ligne">
            <span class="badge badge-categorie">{{ pack.categorie }}</span>
            <span v-if="pack.enPromotion" class="badge badge-promo-terracotta">PACK EN PROMO</span>
            <span class="texte-petit">{{ pack.niveau }} · {{ pack.duree }}</span>
          </div>
          <h1>{{ pack.titre }}</h1>
          <p class="pack-prix-detail">
            <span v-if="pack.enPromotion && pack.prixOriginal" class="prix-barre">{{ pack.prixOriginal }} DT</span>
            <strong>{{ pack.prixJour }} DT</strong> <span class="texte-petit">/ jour</span>
          </p>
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
          <label for="taille-pack" class="champ-label">Taille (obligatoire)</label>
          <select id="taille-pack" class="champ-controle" v-model="tailleChoisie" @change="erreurTaille = ''">
            <option value="" disabled>Choisir une taille</option>
            <option v-for="taille in pack.tailles" :key="taille">{{ taille }}</option>
          </select>
          <p v-if="erreurTaille" class="champ-erreur">{{ erreurTaille }}</p>
        </div>

        <div class="actions">
          <button class="bouton bouton-pill" :disabled="disponibilite === 0" @click="reserver">
            Ajouter au panier
          </button>
          <button class="bouton secondaire bouton-pill" @click="annuler">Retirer du panier</button>
        </div>
      </div>
    </section>

    <section class="section carte carte-moderne">
      <div class="onglets-barre" role="tablist" aria-label="Informations du pack">
        <button
          type="button"
          role="tab"
          class="onglet-bouton"
          :class="{ actif: ongletActif === 'description' }"
          :aria-selected="ongletActif === 'description'"
          @click="ongletActif = 'description'"
        >
          Description
        </button>
        <button
          type="button"
          role="tab"
          class="onglet-bouton"
          :class="{ actif: ongletActif === 'equipements' }"
          :aria-selected="ongletActif === 'equipements'"
          @click="ongletActif = 'equipements'"
        >
          Équipements ({{ pack.equipements.length }})
        </button>
        <button
          type="button"
          role="tab"
          class="onglet-bouton"
          :class="{ actif: ongletActif === 'avis' }"
          :aria-selected="ongletActif === 'avis'"
          @click="ongletActif = 'avis'"
        >
          Avis ({{ avisDuPack.length }})
        </button>
      </div>

      <div v-show="ongletActif === 'description'" class="onglet-contenu" role="tabpanel">
        <p>{{ pack.description }}</p>
        <p class="texte-doux">
          Niveau recommandé : <strong>{{ pack.niveau }}</strong> · Durée conseillée :
          <strong>{{ pack.duree }}</strong>.
        </p>
      </div>

      <div v-show="ongletActif === 'equipements'" class="onglet-contenu" role="tabpanel">
        <PackFeatures :equipements="pack.equipements" />
      </div>

      <div v-show="ongletActif === 'avis'" class="onglet-contenu" role="tabpanel">
        <ReviewForm :pack-id-fixe="pack.id" @review-submitted="envoyerAvisPack" />
        <ReviewList v-if="avisDuPack.length > 0" :reviews="avisDuPack" />
        <p v-else class="etat-vide">Aucun avis pour ce pack pour le moment.</p>
      </div>
    </section>

    <section v-if="packsSimilaires.length > 0" class="section">
      <div class="section-entete">
        <h2>Packs similaires</h2>
        <p class="texte-doux">D'autres formules dans la catégorie {{ pack.categorie }}</p>
      </div>
      <div class="grille">
        <PackCard v-for="similaire in packsSimilaires" :key="similaire.id" :pack="similaire" :reviews="reviews" />
      </div>
    </section>
  </template>

  <section v-else class="section etat-vide">
    <h2>Pack introuvable</h2>
    <p>Le pack demandé n'existe pas ou n'est plus disponible.</p>
    <RouterLink to="/packs" class="bouton bouton-pill">Retour aux packs</RouterLink>
  </section>
  </div>
</template>
