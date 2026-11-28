<script>
export default {
  name: 'App',
  data() {
    return {
      agence: 'CapAventure Tunisie',
      client: 'Sami',
      abonneClub: true,
      tarifJournalierBase: 75,
      panier: [],
      reviews: [],
      reglesSecurite: [
        'Contrôle obligatoire des mousquetons avant le départ',
        "Pièce d'identité et caution requises",
        'Restitution du matériel propre et inspecté',
      ],
      packs: [
        {
          id: 1,
          titre: 'Pack Expédition Haute Randonnée',
          description: 'Matériel professionnel certifié pour traversées et expéditions de 3 à 7 jours.',
          lienGuide: 'https://example.com/guides/haute-randonnee',
          enPromotion: true,
          equipements: [
            'Tente ultralégère 2P',
            'Matelas thermique R-value 4.5',
            'Kit secours & balise GPS',
          ],
          tailles: ['40 Litres (Court séjour)', '60 Litres (Standard)', '80 Litres (Grande autonomie)'],
          variantes: [
            { id: 7001, nom: 'Alpin (Montagne)', couleur: '#0284c7', image: '/images/pack_alpin.jpg', places: 14 },
            { id: 7002, nom: 'Désert (Sahara)', couleur: '#d97706', image: '/images/pack_trek.jpg', places: 0 },
            { id: 7003, nom: 'Bivouac Forestier', couleur: '#16a34a', image: '/images/pack_bivouac.jpg', places: 4 },
          ],
        },
        {
          id: 2,
          titre: 'Pack Kayak & Mer',
          description: 'Tout le nécessaire pour explorer les côtes et les lagons en kayak.',
          lienGuide: 'https://example.com/guides/kayak',
          enPromotion: false,
          equipements: ['Kayak 2 places', 'Gilets de sauvetage', 'Sac étanche 30 L'],
          tailles: ['Taille S', 'Taille M', 'Taille L'],
          variantes: [
            { id: 8001, nom: 'Côtier', couleur: '#0891b2', image: '/images/kayak_cotier.jpg', places: 12 },
            { id: 8002, nom: 'Lagon', couleur: '#7c3aed', image: '/images/kayak_lagon.jpg', places: 3 },
          ],
        },
        {
          id: 3,
          titre: 'Pack Désert & Étoiles',
          description: 'Bivouac sous les étoiles dans le Sahara tunisien.',
          lienGuide: 'https://example.com/guides/desert',
          enPromotion: true,
          equipements: ['Tente touareg', 'Sac de couchage -5°C', 'Lampe frontale'],
          tailles: ['Taille unique'],
          variantes: [
            { id: 9001, nom: 'Dunes', couleur: '#ca8a04', image: '/images/desert_dunes.jpg', places: 6 },
            { id: 9002, nom: 'Oasis', couleur: '#15803d', image: '/images/desert_oasis.jpg', places: 0 },
          ],
        },
      ],
      inventaire: [
        { id: 101, equipement: 'Tente 4 Saisons Dôme', prixJour: 40, stock: 6 },
        { id: 102, equipement: 'Kit Harnais & Baudrier', prixJour: 25, stock: 2 },
        { id: 103, equipement: 'Réchaud Bivouac Gaz', prixJour: 15, stock: 0 },
      ],
    }
  },
  methods: {
    ajouterAuPanier(id) {
      this.panier.push(id)
    },
    retirerDuPanier(id) {
      const index = this.panier.indexOf(id)
      if (index > -1) {
        this.panier.splice(index, 1)
      }
    },
    ajouterAvis(review) {
      this.reviews.push(review)
    },
    augmenterStock(id) {
      const article = this.inventaire.find((a) => a.id === id)
      if (article) {
        article.stock += 1
      }
    },
    diminuerStock(id) {
      const article = this.inventaire.find((a) => a.id === id)
      if (article && article.stock > 0) {
        article.stock -= 1
      }
    },
    supprimerItem(id) {
      const index = this.inventaire.findIndex((a) => a.id === id)
      if (index > -1) {
        this.inventaire.splice(index, 1)
      }
    },
  },
}
</script>

<template>
  <header class="site-header">
    <div class="marque">
      <h1>{{ agence }}</h1>
      <p>Bienvenue, {{ client }}</p>
    </div>

    <nav>
      <RouterLink to="/">Accueil</RouterLink>
      <RouterLink to="/packs">Packs</RouterLink>
      <RouterLink to="/panier">Panier ({{ panier.length }})</RouterLink>
      <RouterLink to="/avis">Avis ({{ reviews.length }})</RouterLink>
      <RouterLink to="/materiel">Matériel</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
    </nav>

    <label class="club">
      <input type="checkbox" v-model="abonneClub" />
      Membre du club
    </label>
  </header>

  <main>
    <RouterView
      :agence="agence"
      :packs="packs"
      :panier="panier"
      :reviews="reviews"
      :inventaire="inventaire"
      :abonne-club="abonneClub"
      :tarif-journalier-base="tarifJournalierBase"
      :regles-securite="reglesSecurite"
      @reserve-pack="ajouterAuPanier"
      @cancel-pack="retirerDuPanier"
      @add-review="ajouterAvis"
      @increase-stock="augmenterStock"
      @decrease-stock="diminuerStock"
      @remove-item="supprimerItem"
    />
  </main>

  <footer>
    <p>{{ agence }} : location de matériel de plein air</p>
  </footer>
</template>
