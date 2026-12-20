<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Liderazgo y comunidad</p>
    <h2>Liderazgo pedagógico al servicio de la comunidad educativa.</h2>
    <p class="college-section__lead">
      La Rectoría orienta el proyecto educativo y acompaña el trabajo conjunto
      de estudiantes, familias y equipo escolar para fortalecer una comunidad
      respetuosa, participativa y comprometida con el aprendizaje.
    </p>

    <div class="college-card-grid">
      <article class="college-card">
        <span class="college-card__number">01 · PROYECTO EDUCATIVO</span>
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
        <span class="college-card__number">02 · PARTICIPACIÓN</span>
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

    <details class="college-accordion">
      <summary>Funciones descritas para la Rectoría en la Agenda 2020</summary>
      <div class="college-accordion__body">
        <ol>
          <li>Orientar la ejecución del proyecto educativo institucional.</li>
          <li>Velar por el cumplimiento de las funciones docentes.</li>
          <li>Promover el mejoramiento continuo de la calidad educativa.</li>
          <li>Establecer canales de comunicación entre los estamentos de la comunidad.</li>
          <li>Orientar el proceso educativo con la asistencia del Consejo Académico.</li>
          <li>Ejercer las funciones disciplinarias atribuidas por la ley y el Manual de Convivencia.</li>
          <li>Dirigir y supervisar las actividades académicas, administrativas, de bienestar y proyección comunitaria.</li>
          <li>Planear y organizar las actividades curriculares con los coordinadores.</li>
          <li>Orientar la selección y contratación del personal docente requerido.</li>
          <li>Velar por el buen funcionamiento de la institución.</li>
          <li>Participar en la evaluación institucional.</li>
          <li>Aprobar el presupuesto de ingresos y gastos de los recursos.</li>
          <li>Establecer estímulos y sanciones para el desempeño académico y social de los estudiantes.</li>
          <li>Mantener relaciones activas con las autoridades educativas.</li>
          <li>Presidir el Consejo de Maestros y los consejos Directivo y Académico, y participar en los demás órganos del PEI.</li>
          <li>Administrar los bienes del plantel.</li>
        </ol>
      </div>
    </details>

    <p class="college-source-note">
      Las funciones se organizaron a partir de la Agenda Institucional 2020;
      confírmalas con el colegio antes de considerarlas vigentes.
    </p>
  </section>
</template>

<script>
export default {
  name: "ColegioRectoria"
};
</script>
