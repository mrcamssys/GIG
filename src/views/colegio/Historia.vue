<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Memoria institucional · Proyecto educativo</p>
    <h2>Una historia que reúne la vida del colegio.</h2>
    <p class="college-section__lead">
      Los documentos institucionales reúnen principios, objetivos, símbolos,
      formas de participación y lineamientos académicos del Gimnasio Integral
      Guatiquía. Explora estos temas para conocer los principales componentes
      del proyecto educativo.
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
        <p>Órganos, funciones y espacios de representación de la comunidad educativa.</p>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/7">
        <span class="college-card__number">APRENDIZAJE</span>
        <h3>Plan de estudios</h3>
        <p>Áreas y asignaturas organizadas desde preescolar hasta educación media.</p>
      </RouterLink>
      <RouterLink class="college-card" to="/colegio/8">
        <span class="college-card__number">SÍMBOLOS</span>
        <h3>Bandera, escudo e himno</h3>
        <p>Elementos que representan la identidad de la comunidad educativa.</p>
      </RouterLink>
    </div>
  </section>
</template>

<script>
export default {
  name: "ColegioHistoria"
};
</script>
