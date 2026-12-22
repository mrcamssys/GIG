<template>
  <section class="college-section rectoria-content">
    <p class="college-section__eyebrow">La gestión de Rectoría</p>
    <h2 id="mensaje-rectoria">El liderazgo que acompaña el aprendizaje y la vida escolar.</h2>
    <p class="college-section__lead">
      La Lic. Rubiela Angel Galvis orienta la ejecución del proyecto educativo,
      coordina la planeación curricular con el equipo escolar y acompaña el
      mejoramiento de la calidad educativa. Su labor articula el trabajo de
      docentes, estudiantes y familias alrededor de una formación integral.
    </p>

    <section class="rectoria-profile" aria-labelledby="rectoria-profile-title">
      <div class="rectoria-profile__identity">
        <p class="college-card__number">RECTORA · REPRESENTANTE LEGAL</p>
        <h3 id="rectoria-profile-title">Lic. Rubiela Angel Galvis</h3>
        <p class="rectoria-profile__role">Rectora del Gimnasio Integral Guatiquía</p>
        <p>
          Desde la Rectoría dirige y supervisa las actividades académicas,
          organiza el trabajo curricular con los coordinadores y mantiene
          activos los espacios de participación del Gobierno Escolar.
        </p>
      </div>
      <figure class="rectoria-profile__portrait">
        <img
          :src="baseUrl() + 'fondos/rectora.jpg'"
          alt="Lic. Rubiela Angel Galvis, rectora del Gimnasio Integral Guatiquía"
          loading="lazy"
        >
        <figcaption>Lic. Rubiela Angel Galvis · Rectora</figcaption>
      </figure>
    </section>

    <section class="rectoria-pedagogy" aria-labelledby="rectoria-pedagogy-title">
      <header class="rectoria-pedagogy__heading">
        <p class="college-section__eyebrow">Apuestas pedagógicas institucionales</p>
        <h3 id="rectoria-pedagogy-title">Una educación que conecta el conocimiento con la vida.</h3>
        <p>
          El proyecto educativo que orienta la Rectoría promueve experiencias
          activas, pensamiento crítico y aprendizajes relacionados con el contexto.
        </p>
      </header>
      <div class="rectoria-pedagogy__grid">
        <article class="rectoria-pedagogy-card">
          <span class="rectoria-pedagogy-card__number">01 · EXPERIENCIA</span>
          <h4>Teoría que se lleva a la práctica</h4>
          <p>El equilibrio entre conceptos y experiencias ayuda a construir aprendizajes significativos y aplicables.</p>
        </article>
        <article class="rectoria-pedagogy-card">
          <span class="rectoria-pedagogy-card__number">02 · INDAGACIÓN</span>
          <h4>Pensamiento crítico y autonomía</h4>
          <p>La propuesta formativa busca que cada estudiante analice, cuestione y construya conocimientos con responsabilidad.</p>
        </article>
        <article class="rectoria-pedagogy-card">
          <span class="rectoria-pedagogy-card__number">03 · COMUNIDAD</span>
          <h4>Proyectos conectados con el entorno</h4>
          <p>El trabajo interdisciplinario invita a aprender en colaboración y a responder a necesidades de la comunidad.</p>
        </article>
      </div>
    </section>

    <div class="college-card-grid rectoria-links">
      <article class="college-card">
        <span class="college-card__number">PROYECTO EDUCATIVO</span>
        <h3>Una visión compartida</h3>
        <p>
          La misión y la visión institucionales sirven de guía para las
          experiencias de aprendizaje y la vida cotidiana del colegio.
        </p>
        <RouterLink class="college-text-link" to="/colegio/1">
          Conoce la misión y visión <span aria-hidden="true">→</span>
        </RouterLink>
      </article>
      <article class="college-card">
        <span class="college-card__number">PARTICIPACIÓN</span>
        <h3>Diálogo y convivencia</h3>
        <p>
          El liderazgo escolar se fortalece con la participación y el diálogo
          entre quienes hacen parte de la comunidad educativa.
        </p>
        <RouterLink class="college-text-link" to="/colegio/4">
          Explora el Gobierno Escolar <span aria-hidden="true">→</span>
        </RouterLink>
      </article>
    </div>

    <section class="rectoria-functions" aria-labelledby="rectoria-functions-title">
      <header class="rectoria-functions__heading">
        <div>
          <p class="college-section__eyebrow">Responsabilidades rectorales · 16 funciones</p>
          <h3 id="rectoria-functions-title">¿Cómo se organiza el liderazgo?</h3>
        </div>
        <span aria-hidden="true">01 — 16</span>
      </header>
      <p class="rectoria-functions__intro">
        Las responsabilidades descritas para la Rectoría se agrupan en cuatro
        ámbitos para facilitar su lectura.
      </p>

      <div class="rectoria-functions__grid">
        <article
          v-for="group in functionGroups"
          :key="group.title"
          class="rectoria-function-card"
        >
          <span class="rectoria-function-card__icon" :class="group.icon" aria-hidden="true"></span>
          <h4>{{ group.title }}</h4>
          <ol>
            <li v-for="item in group.functions" :key="item.number">
              <span class="rectoria-function-card__number">{{ item.number }}</span>
              <span>{{ item.text }}</span>
            </li>
          </ol>
        </article>
      </div>
    </section>

    <p class="college-source-note">
      Las funciones se presentan agrupadas a partir de la información
      institucional sobre Rectoría. Los énfasis pedagógicos corresponden a los
      objetivos formativos y de calidad del proyecto educativo institucional.
    </p>
  </section>
</template>

<script>
const functionGroups = [
  {
    title: "Proyecto educativo y calidad",
    icon: "icon-books",
    functions: [
      { number: "01", text: "Orientar la ejecución del proyecto educativo institucional." },
      { number: "03", text: "Promover el continuo mejoramiento de la calidad de la educación en la institución." },
      { number: "05", text: "Orientar el proceso educativo con la asistencia del Consejo Académico." },
      { number: "08", text: "Planear y organizar con los coordinadores las actividades curriculares de la institución." },
      { number: "11", text: "Participar en la evaluación institucional." }
    ]
  },
  {
    title: "Comunidad y convivencia",
    icon: "icon-users",
    functions: [
      { number: "02", text: "Velar por el cumplimiento de las funciones docentes." },
      { number: "04", text: "Establecer canales de comunicación entre los diferentes estamentos de la comunidad educativa." },
      { number: "06", text: "Ejercer las funciones disciplinarias que le atribuya la ley y el reglamento o Manual de Convivencia." },
      { number: "13", text: "Establecer estímulos y sanciones para el buen desempeño académico y social de los estudiantes." }
    ]
  },
  {
    title: "Gestión institucional y recursos",
    icon: "icon-office",
    functions: [
      { number: "07", text: "Dirigir, orientar y supervisar las actividades académicas, administrativas, de bienestar y proyección de la comunidad." },
      { number: "09", text: "Orientar los procesos de selección y contratación del personal docente requerido." },
      { number: "10", text: "Controlar el buen funcionamiento de la institución educativa." },
      { number: "12", text: "Aprobar el presupuesto de ingresos y gastos de los recursos." },
      { number: "16", text: "Administrar los bienes del plantel." }
    ]
  },
  {
    title: "Relaciones y Gobierno Escolar",
    icon: "icon-bubbles",
    functions: [
      { number: "14", text: "Mantener activas las relaciones con las autoridades educativas." },
      { number: "15", text: "Presidir el Consejo de Maestros, Directivo y Académico, y participar en los demás órganos del PEI." }
    ]
  }
];

export default {
  name: "ColegioRectoria",
  data() {
    return { functionGroups };
  },
  methods: {
    baseUrl() {
      return import.meta.env.BASE_URL;
    }
  }
};
</script>
