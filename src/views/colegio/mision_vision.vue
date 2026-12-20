<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Horizonte institucional</p>
    <h2>Misión, visión y responsabilidad social.</h2>
    <p class="college-section__lead">
      La propuesta institucional reúne formación académica, convivencia y
      desarrollo humano. En el centro sitúa a cada estudiante como participante
      activo de su aprendizaje y de la vida en comunidad.
    </p>

    <article class="college-card mb-4">
      <span class="college-card__number">OBJETO SOCIAL</span>
      <h3>Calidad académica y convivencia</h3>
      <p>
        El colegio expresa como propósito atender las necesidades y
        expectativas de maestros, familias y estudiantes, procurando calidad
        académica y una convivencia positiva.
      </p>
    </article>

    <div class="college-card-grid">
      <article
        class="college-card mission-vision-card"
        :style="{ '--card-background': 'url(' + baseUrl() + 'fondos/mision.jpg)' }"
      >
        <span class="college-card__number">01 / MISIÓN</span>
        <h3>Educar para la autonomía</h3>
        <p>
          La filosofía institucional propone una educación que impulse la
          transformación personal y social. Busca fortalecer valores éticos,
          morales y culturales, el pensamiento crítico, la solidaridad y el
          servicio.
        </p>
        <p>
          También plantea reconocer al estudiante desde su realidad y etapa de
          desarrollo, promover aprendizajes basados en la experiencia y
          acompañar la construcción de criterio, autonomía y libertad.
        </p>
      </article>
      <article
        class="college-card mission-vision-card"
        :style="{ '--card-background': 'url(' + baseUrl() + 'fondos/vision.jpg)' }"
      >
        <span class="college-card__number">02 / VISIÓN</span>
        <h3>Una comunidad de alta calidad</h3>
        <p>
          La visión publicada proyecta al Gimnasio Integral Guatiquía como una
          institución de alta calidad académica y convivencial, cuyos egresados
          sean personas autónomas y competentes en su contexto.
        </p>
      </article>
    </div>

    <hr class="college-rule">
    <h3>Responsabilidad social</h3>
    <p>
      El colegio invita a ejercer derechos y deberes, fortalecer la autoestima
      y la autorregulación, y construir relaciones basadas en el respeto, la
      autonomía y la sana convivencia. Su planteamiento busca que niñas, niños
      y jóvenes participen en el bienestar colectivo y actúen como agentes de
      cambio en su entorno.
    </p>

    <hr class="college-rule">
    <p class="college-section__eyebrow">Propósitos del proyecto educativo</p>
    <h3>Objetivos institucionales</h3>
    <article class="college-objective">
      <span class="college-card__number">OBJETIVO GENERAL</span>
      <p>
        Formar una comunidad educativa que promueva la convivencia pacífica y
        forme estudiantes con pensamiento analítico y crítico, preparados para
        asumir con responsabilidad los retos de su contexto.
      </p>
    </article>
    <h3 class="mt-4">Objetivos específicos</h3>
    <ul class="college-objective-list">
      <li>
        Desarrollar las potencialidades de los estudiantes en un ambiente de
        convivencia y colaboración.
      </li>
      <li>
        Orientar una formación integral basada en principios y valores éticos,
        que favorezca la construcción autónoma del conocimiento.
      </li>
      <li>
        Construir proyectos interdisciplinarios relacionados con las
        necesidades de la comunidad y el PEI.
      </li>
      <li>
        Equilibrar teoría y práctica para propiciar aprendizajes significativos.
      </li>
      <li>
        Preparar académicamente a los estudiantes para continuar su formación.
      </li>
    </ul>
    <p class="college-source-note">
      Los objetivos institucionales se presentan de forma organizada para
      facilitar su consulta.
    </p>
  </section>
</template>

<script>
export default {
  name: "ColegioMisionVision",
  methods: {
    baseUrl() {
      return import.meta.env.BASE_URL;
    }
  }
};
</script>
