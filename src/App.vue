<template>
  <div class="app-shell">
    <menux />
    <main class="site-main" :class="{ 'site-main--home': $route.name === 'Home' || $route.name === 'Home2' }">
      <nav class="site-social-bar" aria-label="Redes sociales">
        <span>Síguenos</span>
        <a href="https://www.facebook.com/gimnasioguatiquia.edu.co" aria-label="Facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
        <a href="https://twitter.com/GGuatiquia" aria-label="Twitter" target="_blank" rel="noopener noreferrer">Twitter</a>
        <a href="https://www.youtube.com/channel/UCA-uViVcw5eRX70yLo1EgUw" aria-label="YouTube" target="_blank" rel="noopener noreferrer">YouTube</a>
      </nav>
      <router-view />
    </main>
    <piepagina />
  </div>
</template>

<script>
import Menux from "./components/Menux.vue";
import Piepagina from "./components/Piepagina.vue";
export default {
  components: { Menux, Piepagina },
};
</script>

<style>
@import "./assets/site-theme.css";
</style>
