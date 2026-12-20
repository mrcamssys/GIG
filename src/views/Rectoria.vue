<template>
  <div class="institutional-page rectoria-page">
    <header class="college-hero">
      <div class="college-hero__content">
        <p class="college-eyebrow">Gimnasio Integral Guatiquía <span>·</span> Comunidad educativa</p>
        <h1>Rectoría</h1>
        <p class="college-hero__intro">
          Liderazgo pedagógico, participación y trabajo conjunto al servicio de
          la formación integral.
        </p>
        <div class="college-hero__meta">
          <span>Ciudad Bolívar, Bogotá</span>
          <span>Proyecto educativo y comunidad</span>
        </div>
      </div>
      <div class="college-hero__seal" aria-hidden="true">GIG</div>
    </header>

    <div class="rectoria-page__content">
      <nav class="college-breadcrumb" aria-label="Ruta de navegación">
        <RouterLink to="/">Inicio</RouterLink>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Rectoría</span>
      </nav>
      <RectoriaContent />
    </div>
  </div>
</template>

<script>
import RectoriaContent from "./colegio/rectoria.vue";
import "./colegio/institutional.css";

export default {
  name: "RectoriaPage",
  components: {
    RectoriaContent
  }
};
</script>
