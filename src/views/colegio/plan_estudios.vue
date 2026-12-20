<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Aprendizaje · Plan de estudios</p>
    <h2>Áreas y asignaturas por nivel.</h2>
    <p class="college-section__lead">
      Consulta las áreas y asignaturas disponibles para cada nivel, desde
      preescolar hasta educación media.
    </p>

    <div class="college-study-grid">
      <details
        v-for="(stage, index) in stages"
        :key="stage.title"
        class="college-accordion college-study-card"
      >
        <summary>
          <span>
            <span class="college-card__number">{{ String(index + 1).padStart(2, "0") }} / {{ stage.level }}</span>
            <span class="college-study-card__title">{{ stage.title }}</span>
          </span>
        </summary>
        <div class="college-accordion__body college-study-card__body">
          <div v-for="area in stage.areas" :key="area.name" class="college-study-area">
            <h4>{{ area.name }}</h4>
            <ul>
              <li v-for="subject in area.subjects" :key="subject">{{ subject }}</li>
            </ul>
          </div>
        </div>
      </details>
    </div>

    <p class="college-source-note">
      Áreas y asignaturas agrupadas por nivel educativo para facilitar su consulta.
    </p>
  </section>
</template>

<script>
import { studyStages } from "./planEstudios.js";

export default {
  name: "ColegioPlanEstudios",
  data() {
    return { stages: studyStages };
  }
};
</script>
