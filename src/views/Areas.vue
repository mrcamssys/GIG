<template>
  <main class="institutional-page">
    <header class="college-hero">
      <div class="college-hero__content">
        <p class="college-eyebrow">Gimnasio Integral Guatiquía <span>·</span> Áreas del Saber</p>
        <h1>Aprendizajes para cada etapa.</h1>
        <p class="college-hero__intro">
          Explora las áreas y asignaturas que acompañan el desarrollo de los
          estudiantes desde preescolar hasta educación media.
        </p>
        <div class="college-hero__meta">
          <span>Formación integral</span>
          <span>Preescolar · Primaria · Secundaria · Media</span>
        </div>
      </div>
      <div class="college-hero__seal" aria-hidden="true">GIG</div>
    </header>

    <div class="college-layout">
      <nav class="college-navigation" aria-label="Niveles educativos">
        <p class="college-navigation__label">Explora por nivel</p>
        <a
          v-for="(stage, index) in stages"
          :key="stage.id"
          class="college-navigation__link"
          :href="`#${stage.id}`"
        >
          <span>{{ String(index + 1).padStart(2, "0") }}</span>
          {{ stage.title }}
        </a>
        <RouterLink class="college-navigation__contact" to="/colegio/7">
          Consulta también
          <strong>Plan de estudios <span aria-hidden="true">↗</span></strong>
        </RouterLink>
      </nav>

      <div class="college-content">
        <div class="college-breadcrumb" aria-label="Ruta de navegación">
          <RouterLink to="/">Inicio</RouterLink>
          <span aria-hidden="true">/</span>
          <span>Áreas del Saber</span>
        </div>

        <section class="college-section">
          <p class="college-section__eyebrow">Aprendizaje · Plan de estudios</p>
          <h2>Explora las áreas por etapa educativa.</h2>
          <p class="college-section__lead">
            Consulta las asignaturas agrupadas por nivel. En preescolar se
            presentan las dimensiones de desarrollo; en los demás niveles, las
            áreas y asignaturas descritas en el plan de estudios.
          </p>

          <section class="college-learning-framework" aria-labelledby="college-learning-title">
            <header>
              <p class="college-section__eyebrow">Una lectura pedagógica</p>
              <h3 id="college-learning-title">Aprender haciendo, pensando y colaborando.</h3>
            </header>
            <div class="college-learning-grid">
              <article
                v-for="(approach, index) in learningApproaches"
                :key="approach.name"
                class="college-learning-card"
              >
                <span>{{ String(index + 1).padStart(2, "0") }}</span>
                <h4>{{ approach.name }}</h4>
                <p>{{ approach.description }}</p>
              </article>
            </div>
          </section>

          <section
            v-for="(stage, stageIndex) in stages"
            :id="stage.id"
            :key="stage.id"
            class="college-area-stage"
            :aria-labelledby="`${stage.id}-title`"
          >
            <header class="college-area-stage__heading">
              <div>
                <p class="college-section__eyebrow">{{ stage.level }}</p>
                <h3 :id="`${stage.id}-title`">{{ stage.title }}</h3>
              </div>
              <span>{{ stage.groupLabel }}</span>
            </header>
            <p class="college-area-stage__guide">{{ stage.pedagogicalGuide }}</p>

            <div class="college-area-grid">
              <article
                v-for="(area, areaIndex) in stage.areas"
                :key="area.name"
                class="college-area-card"
              >
                <span class="college-area-card__number">
                  {{ String(stageIndex + 1).padStart(2, "0") }}.{{ String(areaIndex + 1).padStart(2, "0") }}
                </span>
                <h4>{{ area.name }}</h4>
                <p class="college-area-card__explanation">{{ area.explanation }}</p>
                <ul>
                  <li v-for="subject in area.subjects" :key="subject">{{ subject }}</li>
                </ul>
              </article>
            </div>
          </section>

          <p class="college-source-note">
            Las explicaciones constructivistas, Montessori y de Piaget son una
            propuesta pedagógica para presentar el plan; no afirman que el PEI
            haya adoptado oficialmente esos modelos. Las etapas de desarrollo
            son orientativas y no determinan el ritmo de cada estudiante. El
            contenido se organizó a partir de la información institucional
            disponible.
          </p>
        </section>
      </div>
    </div>
  </main>
</template>

<script>
import { studyStages } from "./colegio/planEstudios.js";
import {
  areaExplanations,
  learningApproaches,
  stageApproaches
} from "./areasPedagogicas.js";
import "./colegio/institutional.css";

export default {
  name: "AreasView",
  data() {
    return {
      learningApproaches,
      stages: studyStages.map((stage) => ({
        ...stage,
        pedagogicalGuide: stageApproaches[stage.id],
        areas: stage.areas.map((area) => ({
          ...area,
          explanation: areaExplanations[stage.id][area.name]
        }))
      }))
    };
  }
};
</script>
