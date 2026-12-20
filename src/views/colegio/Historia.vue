<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Memoria institucional · Agenda 2020</p>
    <h2>Una agenda que reúne la vida del colegio.</h2>
    <p class="college-section__lead">
      La Agenda Institucional 2020 recoge principios, objetivos, símbolos,
      formas de participación y lineamientos académicos del Gimnasio Integral
      Guatiquía. Explora sus temas para conocer el proyecto educativo tal como
      quedó organizado en ese documento.
    </p>

    <div class="college-card-grid">
      <RouterLink class="college-card" to="/colegio/3">
        <span class="college-card__number">IDENTIDAD</span>
        <h3>Valores institucionales</h3>
        <p>Los principios que orientan el respeto, la responsabilidad y la vida en comunidad.</p>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/4">
        <span class="college-card__number">PARTICIPACIÓN</span>
        <h3>Gobierno escolar</h3>
        <p>Órganos, funciones y espacios de representación descritos en la agenda.</p>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/7">
        <span class="college-card__number">APRENDIZAJE</span>
        <h3>Plan de estudios</h3>
        <p>Áreas y asignaturas organizadas desde preescolar hasta educación media.</p>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/8">
        <span class="college-card__number">SÍMBOLOS</span>
        <h3>Bandera, escudo e himno</h3>
        <p>Elementos de identidad institucional transcritos de la Agenda 2020.</p>
      </RouterLink>
    </div>
  </section>
</template>

<script>
export default {
  name: "ColegioHistoria"
};
</script>
