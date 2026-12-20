<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Proyecto educativo · Agenda 2020</p>
    <h2>Una comunidad que aprende, participa y crece.</h2>
    <p class="college-section__lead">
      El Gimnasio Integral Guatiquía orienta su propuesta al desarrollo humano,
      la convivencia y la formación ética. La Agenda Institucional 2020 reúne
      objetivos, valores y experiencias para acompañar a cada estudiante en la
      construcción de su proyecto de vida.
    </p>

    <article class="college-objective">
      <span class="college-card__number">PROPÓSITO INSTITUCIONAL</span>
      <p>
        Formar una comunidad educativa que promueva la convivencia pacífica y
        estudiantes con pensamiento analítico y crítico, preparados para asumir
        con responsabilidad los retos de su contexto.
      </p>
    </article>

    <div class="college-card-grid college-overview-links">
      <RouterLink class="college-card" to="/colegio/3">
        <span class="college-card__number">01 / IDENTIDAD</span>
        <h3>Valores para convivir</h3>
        <p>Honestidad, solidaridad, responsabilidad, respeto, equidad y perseverancia.</p>
        <span class="college-text-link">Conocer los valores <span aria-hidden="true">→</span></span>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/4">
        <span class="college-card__number">02 / PARTICIPACIÓN</span>
        <h3>Gobierno escolar</h3>
        <p>Conoce los órganos y las formas de participación descritos en la agenda.</p>
        <span class="college-text-link">Explorar la participación <span aria-hidden="true">→</span></span>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/5">
        <span class="college-card__number">03 / MEJORA</span>
        <h3>Calidad educativa</h3>
        <p>Revisa la política y los objetivos de calidad transcritos.</p>
        <span class="college-text-link">Ver objetivos <span aria-hidden="true">→</span></span>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/7">
        <span class="college-card__number">04 / APRENDIZAJE</span>
        <h3>Plan de estudios</h3>
        <p>Consulta las áreas y asignaturas organizadas por nivel educativo.</p>
        <span class="college-text-link">Ver áreas y asignaturas <span aria-hidden="true">→</span></span>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/8">
        <span class="college-card__number">05 / SÍMBOLOS</span>
        <h3>Bandera, escudo e himno</h3>
        <p>Conoce los símbolos institucionales y la letra del himno.</p>
        <span class="college-text-link">Conocer los símbolos <span aria-hidden="true">→</span></span>
      </RouterLink>
    </div>

    <hr class="college-rule">
    <p class="college-section__eyebrow">Vida escolar</p>
    <h3>Actividades y bienestar</h3>
    <p>
      La agenda menciona actividades extracurriculares y servicios que
      acompañan el desarrollo personal, académico y comunitario.
    </p>
    <ul class="college-chip-list" aria-label="Actividades extracurriculares">
      <li>Artes y música</li>
      <li>Deporte y Hapkido</li>
      <li>Inglés</li>
      <li>Gimnasia</li>
    </ul>

    <h3 class="mt-4">Servicios de bienestar</h3>
    <ul class="college-chip-list" aria-label="Servicios de bienestar">
      <li>Psicoorientación</li>
      <li>Fonoaudiología</li>
      <li>Biblioteca</li>
      <li>Escuela de padres</li>
      <li>Tienda escolar</li>
      <li>Sala de informática</li>
    </ul>

    <details class="college-accordion">
      <summary>Orientación y trabajo social</summary>
      <div class="college-accordion__body">
        <p>
          La Agenda Institucional 2020 describe este servicio como un apoyo a
          estudiantes en los ámbitos personal, familiar, académico y social.
        </p>
        <ul>
          <li>Diseñar estrategias de aprendizaje, formación y adaptación al entorno escolar.</li>
          <li>Identificar situaciones que afectan al grupo junto con docentes y directores de curso.</li>
          <li>Brindar herramientas para fortalecer el rendimiento académico y social.</li>
          <li>Promover programas de desarrollo para niñas, niños y adolescentes.</li>
          <li>Desarrollar actividades de exploración y orientación profesional.</li>
          <li>Participar en los comités institucionales que lo requieran.</li>
          <li>Atender casos especiales de comportamiento.</li>
          <li>Mediar en dificultades entre integrantes de la comunidad educativa.</li>
          <li>Realizar remisiones a entidades externas cuando se requiera apoyo adicional.</li>
          <li>Proponer talleres que fortalezcan la relación entre escuela, familia y sociedad.</li>
        </ul>
      </div>
    </details>

    <p class="college-source-note">
      El contenido de esta sección se organizó a partir de la Agenda
      Institucional 2020. Confirma con el colegio la vigencia de actividades,
      servicios y lineamientos.
    </p>
  </section>
</template>

<script>
export default {
  name: "ColegioOverview"
};
</script>
