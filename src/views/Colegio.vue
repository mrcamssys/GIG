<template>
  <main class="institutional-page">
    <header class="college-hero">
      <div class="college-hero__content">
        <p class="college-eyebrow">Gimnasio Integral Guatiquía <span>·</span> El colegio</p>
        <h1>Formación integral para transformar nuestro entorno.</h1>
        <p class="college-hero__intro">
          Un proyecto educativo centrado en las personas, la convivencia y la
          construcción de una comunidad solidaria.
        </p>
        <div class="college-hero__meta">
          <span>Ciudad Bolívar, Bogotá</span>
          <span>Educación · Comunidad · Proyecto de vida</span>
        </div>
      </div>
      <div class="college-hero__seal" aria-hidden="true">GIG</div>
    </header>

    <div class="college-layout">
      <nav class="college-navigation" aria-label="Información del colegio">
        <p class="college-navigation__label">Conoce el colegio</p>
        <RouterLink
          v-for="section in sections"
          :key="section.id"
          :to="section.path"
          class="college-navigation__link"
          :aria-current="currentSection === section.id ? 'page' : null"
        >
          <span>{{ section.number }}</span>
          {{ section.title }}
        </RouterLink>
        <a class="college-navigation__contact" href="mailto:soporteadministrativo@gimnasioguatiquia.edu.co">
          ¿Tienes una consulta?
          <strong>Escríbenos <span aria-hidden="true">↗</span></strong>
        </a>
      </nav>

      <div class="college-content">
        <div class="college-breadcrumb" aria-label="Ruta de navegación">
          <RouterLink to="/">Inicio</RouterLink>
          <span aria-hidden="true">/</span>
          <span>El colegio</span>
          <template v-if="currentTitle">
            <span aria-hidden="true">/</span>
            <span>{{ currentTitle }}</span>
          </template>
        </div>

        <Historia v-if="currentSection === '2'" />
        <MisionVision v-else-if="currentSection === '1'" />
        <Gobierno v-else-if="currentSection === '4'" />
        <Calidad v-else-if="currentSection === '5'" />
        <Valores v-else-if="currentSection === '3'" />
        <Rectoria v-else-if="currentSection === '6'" />
        <PlanEstudios v-else-if="currentSection === '7'" />
        <Simbolos v-else-if="currentSection === '8'" />
        <Index v-else />
      </div>
    </div>
  </main>
</template>

<script>
import Historia from "./colegio/Historia.vue";
import MisionVision from "./colegio/mision_vision.vue";
import Valores from "./colegio/valores.vue";
import Gobierno from "./colegio/gobierno.vue";
import Calidad from "./colegio/calidad.vue";
import Rectoria from "./colegio/rectoria.vue";
import PlanEstudios from "./colegio/plan_estudios.vue";
import Simbolos from "./colegio/simbolos.vue";
import Index from "./colegio/index.vue";
import "./colegio/institutional.css";

const sections = [
  { id: "1", number: "01", title: "Misión y visión", path: "/colegio/1" },
  { id: "2", number: "02", title: "Nuestra historia", path: "/colegio/2" },
  { id: "3", number: "03", title: "Valores", path: "/colegio/3" },
  { id: "4", number: "04", title: "Gobierno escolar", path: "/colegio/4" },
  { id: "5", number: "05", title: "Calidad educativa", path: "/colegio/5" },
  { id: "6", number: "06", title: "Rectoría", path: "/colegio/6" },
  { id: "7", number: "07", title: "Plan de estudios", path: "/colegio/7" },
  { id: "8", number: "08", title: "Símbolos e himno", path: "/colegio/8" }
];

export default {
  name: "ColegioView",
  components: {
    Historia,
    MisionVision,
    Valores,
    Gobierno,
    Calidad,
    Rectoria,
    PlanEstudios,
    Simbolos,
    Index
  },
  data() {
    return { sections };
  },
  computed: {
    currentSection() {
      return String(this.$route.params.id || "0");
    },
    currentTitle() {
      return sections.find(section => section.id === this.currentSection)?.title || "";
    }
  }
};
</script>
