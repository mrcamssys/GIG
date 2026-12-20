<template>
  <section class="college-section">
    <p class="college-section__eyebrow">Principios para convivir</p>
    <h2>Valores que orientan la vida en comunidad.</h2>
    <p class="college-section__lead">
      El colegio propone estos valores como referentes para relacionarse,
      aprender y asumir responsabilidades dentro y fuera de la comunidad
      educativa.
    </p>

    <div class="college-card-grid college-values-grid">
      <article
        v-for="(value, index) in values"
        :key="value.title"
        class="college-card"
        :style="{ '--value-background': 'url(' + baseUrl() + 'fondos/' + value.image + ')' }"
      >
        <span class="college-card__number">{{ String(index + 1).padStart(2, "0") }}</span>
        <h3>{{ value.title }}</h3>
        <p>{{ value.description }}</p>
      </article>
    </div>
    <p class="college-source-note">
      Valores institucionales organizados para facilitar su consulta.
    </p>
  </section>
</template>

<script>
export default {
  name: "ColegioValores",
  methods: {
    baseUrl() {
      return import.meta.env.BASE_URL;
    }
  },
  data() {
    return {
      values: [
        {
          title: "Honestidad",
          image: "honestidad.jpg",
          description:
            "Actuar con transparencia y lealtad, y mantener coherencia entre los ideales, las decisiones y el proyecto de vida."
        },
        {
          title: "Solidaridad",
          image: "solidaridad.jpg",
          description:
            "Apoyar a otras personas, colaborar para alcanzar propósitos comunes y valorar los aportes de cada integrante."
        },
        {
          title: "Responsabilidad",
          image: "responsabilidad.jpg",
          description:
            "Asumir las consecuencias de los propios actos y cumplir las tareas con diligencia, seriedad y prudencia."
        },
        {
          title: "Respeto",
          image: "respeto.jpg",
          description:
            "Promover una convivencia pacífica mediante la empatía y el reconocimiento de los pensamientos y acciones de los demás."
        },
        {
          title: "Equidad",
          image: "equidad.jpg",
          description:
            "Defender la igualdad de oportunidades, rechazar la discriminación y construir vínculos que acerquen a las personas."
        },
        {
          title: "Perseverancia",
          image: "perseverancia.jpg",
          description:
            "Mantener el compromiso con las tareas emprendidas y trabajar para llevarlas a buen término."
        }
      ]
    };
  }
};
</script>
