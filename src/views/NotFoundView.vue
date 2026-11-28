<script>
export default {
  name: 'NotFoundView',
  inheritAttrs: false,
}
</script>

<template>
  <section class="section etat-vide">
    <h2>Page introuvable</h2>
    <p>La page que vous cherchez n'existe pas.</p>
    <RouterLink to="/" class="bouton">Retour à l'accueil</RouterLink>
  </section>
</template>
