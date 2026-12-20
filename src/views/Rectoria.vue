<template>
  <main class="institutional-page rectoria-page">
    <header class="rectoria-masthead">
      <RouterLink class="rectoria-masthead__brand" to="/" aria-label="Gimnasio Integral Guatiquía, inicio">
        <span class="rectoria-masthead__seal" aria-hidden="true">GIG</span>
        <span class="rectoria-masthead__name">Gimnasio Integral Guatiquía<small>Institución educativa · Bogotá</small></span>
      </RouterLink>
      <span class="rectoria-masthead__section">Rectoría</span>
    </header>

    <div class="rectoria-page__rule" aria-hidden="true"></div>

    <section class="rectoria-hero" aria-labelledby="rectoria-title">
      <div class="rectoria-hero__content">
        <nav class="rectoria-breadcrumb" aria-label="Ruta de navegación">
          <RouterLink to="/">Inicio</RouterLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Rectoría</span>
        </nav>
        <p class="rectoria-hero__eyebrow">Liderazgo institucional</p>
        <h1 id="rectoria-title">Una comunidad que avanza cuando trabaja unida.</h1>
        <p class="rectoria-hero__lead">
          Desde la Rectoría acompañamos el proyecto educativo, el diálogo y la
          participación de estudiantes, familias y equipo escolar.
        </p>
        <a class="rectoria-hero__action" href="#mensaje-rectoria">
          Conoce a la rectora <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div class="rectoria-hero__mark" aria-hidden="true">
        <span>G</span>
        <small>GIMNASIO INTEGRAL<br>GUATIQUÍA</small>
      </div>
    </section>

    <div class="rectoria-page__content">
      <RectoriaContent />
    </div>
  </main>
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
