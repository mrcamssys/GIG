<template>
  <main class="institutional-page orientation-page">
    <header class="college-hero">
      <div class="college-hero__content">
        <p class="college-eyebrow">Gimnasio Integral Guatiquía <span>·</span> Bienestar escolar</p>
        <h1>Orientación y Psicología.</h1>
        <p class="college-hero__intro">
          Un espacio de escucha y apoyo para fortalecer aprendizajes, bienestar
          y convivencia en la comunidad educativa.
        </p>
        <div class="college-hero__meta">
          <span>Acompañamiento integral</span>
          <span>Personal · Académico · Familiar · Social</span>
        </div>
      </div>
      <div class="college-hero__seal" aria-hidden="true">GIG</div>
    </header>

    <div class="college-layout">
      <nav class="college-navigation" aria-label="Secciones de orientación y psicología">
        <p class="college-navigation__label">Encuentra orientación</p>
        <a class="college-navigation__link" href="#ambitos">
          <span>01</span>
          Ámbitos de apoyo
        </a>
        <a class="college-navigation__link" href="#proposito">
          <span>02</span>
          Objetivo
        </a>
        <a class="college-navigation__link" href="#funciones">
          <span>03</span>
          Funciones
        </a>
      </nav>

      <div class="college-content">
        <div class="college-breadcrumb" aria-label="Ruta de navegación">
          <RouterLink to="/">Inicio</RouterLink>
          <span aria-hidden="true">/</span>
          <span>Orientación y Psicología</span>
        </div>

        <section class="college-section">
          <p class="college-section__eyebrow">Acompañamiento · Agenda Institucional 2020</p>
          <h2>Un espacio para escuchar, acompañar y crecer.</h2>
          <p class="college-section__lead">
            El documento institucional describe un servicio de apoyo académico
            y de convivencia dirigido a estudiantes en los ámbitos personal,
            familiar, académico y social. El acompañamiento puede solicitarse
            desde el estudiante o proponerse desde el área, y busca construir
            alternativas preventivas, correctivas y reflexivas.
          </p>

          <section id="ambitos" aria-labelledby="orientation-areas-title">
            <header class="college-support-section-heading">
              <div>
                <p class="college-section__eyebrow">Una mirada integral</p>
                <h3 id="orientation-areas-title">Ámbitos de acompañamiento</h3>
              </div>
              <span aria-hidden="true">01 — 04</span>
            </header>

            <div class="college-support-card-grid">
              <article
                v-for="(area, index) in supportAreas"
                :key="area.title"
                class="college-support-card"
              >
                <span
                  class="college-support-card__icon"
                  :class="area.icon"
                  aria-hidden="true"
                ></span>
                <span class="college-card__number">{{ String(index + 1).padStart(2, "0") }}</span>
                <h4>{{ area.title }}</h4>
                <p>{{ area.description }}</p>
              </article>
            </div>
          </section>

          <article id="proposito" class="college-support-purpose">
            <span class="college-card__number">OBJETIVO DEL ACOMPAÑAMIENTO</span>
            <h3>Fortalecer el desarrollo de cada estudiante.</h3>
            <p>
              La Agenda 2020 propone fortalecer las dimensiones afectiva,
              personal, emocional, cognitiva, social y evolutiva del estudiante
              con miras a optimizar su proceso de desarrollo.
            </p>
          </article>

          <section id="funciones" aria-labelledby="orientation-functions-title">
            <header class="college-support-section-heading">
              <div>
                <p class="college-section__eyebrow">Orientación y trabajo social · Agenda 2020</p>
                <h3 id="orientation-functions-title">¿Cómo acompaña el servicio?</h3>
              </div>
              <span aria-hidden="true">10 FUNCIONES</span>
            </header>
            <p class="college-support-functions-intro">
              Las funciones se organizan en tres rutas para facilitar su
              consulta: aprendizaje, desarrollo personal y convivencia.
            </p>

            <div class="college-support-function-grid">
              <article
                v-for="(group, index) in functionGroups"
                :key="group.title"
                class="college-support-function-card"
              >
                <span class="college-support-card__icon" :class="group.icon" aria-hidden="true"></span>
                <span class="college-card__number">{{ String(index + 1).padStart(2, "0") }}</span>
                <h4>{{ group.title }}</h4>
                <ol>
                  <li v-for="(item, itemIndex) in group.functions" :key="itemIndex">
                    {{ item }}
                  </li>
                </ol>
              </article>
            </div>
          </section>

          <p class="college-source-note">
            Información organizada a partir del apartado «Servicios de apoyo:
            Orientación y Trabajo Social» de la Agenda Institucional 2020.
          </p>
        </section>
      </div>
    </div>
  </main>
</template>

<script>
import "./colegio/institutional.css";

const supportAreas = [
  {
    title: "Personal y emocional",
    icon: "icon-user",
    description:
      "Reconocer necesidades, fortalezas y recursos personales que favorecen el bienestar y el desarrollo."
  },
  {
    title: "Familiar",
    icon: "icon-users",
    description:
      "Considerar el contexto familiar como parte del acompañamiento y la construcción de alternativas de apoyo."
  },
  {
    title: "Académico",
    icon: "icon-books",
    description:
      "Identificar factores que influyen en el aprendizaje y proponer herramientas para fortalecer el rendimiento."
  },
  {
    title: "Social y convivencia",
    icon: "icon-bubbles",
    description:
      "Apoyar la adaptación al entorno escolar, las relaciones respetuosas y la resolución de dificultades."
  }
];

const functionGroups = [
  {
    title: "Aprendizaje y adaptación",
    icon: "icon-books",
    functions: [
      "Diseñar estrategias que estimulen a la comunidad educativa en favor del aprendizaje, la formación y la adaptación del estudiante al medio escolar.",
      "Identificar situaciones que afectan al grupo, en coordinación con el docente o director de grupo.",
      "Brindar herramientas para el rendimiento académico, analizando factores que inciden en el proceso escolar y social."
    ]
  },
  {
    title: "Desarrollo y proyecto de vida",
    icon: "icon-user-check",
    functions: [
      "Promover programas que apoyen el desarrollo de niñas, niños y adolescentes.",
      "Elaborar y ejecutar programas de exploración y orientación profesional."
    ]
  },
  {
    title: "Convivencia y redes de apoyo",
    icon: "icon-lifebuoy",
    functions: [
      "Participar en los comités institucionales que lo requieran.",
      "Atender situaciones especiales de comportamiento.",
      "Mediar en dificultades entre integrantes de la comunidad educativa.",
      "Valorar situaciones y realizar remisiones a entidades externas cuando se requiera apoyo.",
      "Proponer talleres que fortalezcan la relación entre escuela, familia y sociedad."
    ]
  }
];

export default {
  name: "OrientacionPsicologia",
  data() {
    return {
      supportAreas,
      functionGroups
    };
  }
};
</script>
