<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Aprendizaje · Agenda 2020</p>
    <h2>Áreas y asignaturas por nivel.</h2>
    <p class="college-section__lead">
      La Agenda Institucional 2020 organiza el plan de estudios desde
      preescolar hasta educación media. Explora cada nivel para consultar las
      áreas y asignaturas transcritas.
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
      Plan de estudios organizado a partir de la Agenda Institucional 2020.
      La oferta académica puede actualizarse; consulta al colegio para confirmar
      las áreas y asignaturas vigentes.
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
