<template>
  <main class="training-page">
    <header class="training-hero">
      <div class="training-hero__content">
        <p class="training-eyebrow">
          <span class="icon-display" aria-hidden="true"></span>
          Centro de aprendizaje digital
        </p>
        <h1>Capacitaciones</h1>
        <p class="training-hero__intro">
          Guías claras para aprender a usar las herramientas del colegio y
          descubrir oportunidades para seguir creciendo.
        </p>
        <a class="training-hero__cta" href="#biblioteca">
          Explorar las guías
          <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div class="training-hero__visual" aria-hidden="true">
        <span class="training-hero__orbit training-hero__orbit--one"></span>
        <span class="training-hero__orbit training-hero__orbit--two"></span>
        <span class="training-hero__play icon-play3"></span>
        <span class="training-hero__count"><strong>04</strong> guías para ti</span>
      </div>
      <span class="training-hero__spark training-hero__spark--one" aria-hidden="true">✦</span>
      <span class="training-hero__spark training-hero__spark--two" aria-hidden="true">✦</span>
    </header>

    <section id="biblioteca" class="training-library" aria-labelledby="training-title">
      <div class="training-library__intro">
        <div>
          <p class="training-kicker">Aprende a tu ritmo</p>
          <h2 id="training-title">Una guía para cada paso</h2>
          <p>
            Elige un video de la lista para reproducirlo y consultar su tema.
            Puedes volver a cambiar de guía cuando quieras.
          </p>
        </div>
        <a
          class="training-channel-link"
          href="https://www.youtube.com/@gimnasioguatiquiacolegio9610/videos"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver canal institucional
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div class="training-layout">
        <article class="training-feature">
          <div class="training-feature__player">
            <iframe
              :key="selectedVideo.id"
              :src="`https://www.youtube.com/embed/${selectedVideo.id}?rel=0`"
              :title="`Capacitación: ${selectedVideo.title}`"
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>

          <div class="training-feature__details">
            <div class="training-feature__meta">
              <span>{{ selectedVideo.category }}</span>
              <span>{{ String(selectedVideoIndex + 1).padStart(2, "0") }} / 04</span>
            </div>
            <h3>{{ selectedVideo.title }}</h3>
            <p>{{ selectedVideo.description }}</p>
            <div class="training-feature__actions">
              <a
                :href="`https://www.youtube.com/watch?v=${selectedVideo.id}`"
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir en YouTube <span aria-hidden="true">↗</span>
              </a>
              <a
                v-if="selectedVideo.platformUrl"
                :href="selectedVideo.platformUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ir a {{ selectedVideo.platformName }} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <aside class="training-playlist" aria-label="Lista de capacitaciones">
          <div class="training-playlist__heading">
            <div>
              <p class="training-kicker">Tu biblioteca</p>
              <h3>Videos disponibles</h3>
            </div>
            <span>{{ videos.length }}</span>
          </div>

          <div class="training-playlist__items">
            <button
              v-for="(video, index) in videos"
              :key="video.id"
              class="training-video-card"
              :class="{ 'training-video-card--selected': video.id === selectedVideo.id }"
              type="button"
              :aria-label="`Reproducir capacitación: ${video.title}`"
              :aria-pressed="video.id === selectedVideo.id"
              @click="selectedVideoId = video.id"
            >
              <span class="training-video-card__thumbnail">
                <img
                  :src="`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`"
                  alt=""
                  loading="lazy"
                >
                <span class="training-video-card__play icon-play3" aria-hidden="true"></span>
              </span>
              <span class="training-video-card__copy">
                <span class="training-video-card__category">
                  {{ String(index + 1).padStart(2, "0") }} · {{ video.category }}
                </span>
                <strong>{{ video.title }}</strong>
                <span class="training-video-card__description">
                  {{ video.description }}
                </span>
                <span class="training-video-card__action">
                  {{ video.id === selectedVideo.id ? "Reproduciendo" : "Ver capacitación" }}
                </span>
              </span>
            </button>
          </div>
        </aside>
      </div>

      <aside class="training-note">
        <span class="training-note__icon icon-lifebuoy" aria-hidden="true"></span>
        <div>
          <h3>Una recomendación antes de empezar</h3>
          <p>
            Las descripciones resumen los temas indicados en los títulos
            públicos de los videos; consulta cada guía para ver sus contenidos
            completos. El video de inscripción al SENA corresponde a 2024:
            verifica requisitos y fechas vigentes directamente con el SENA.
          </p>
        </div>
      </aside>
    </section>
  </main>
</template>

<script>
const videos = [
  {
    id: "upWk5m9Jbd8",
    title: "Explicación de plataformas institucionales",
    category: "Herramientas del colegio",
    description:
      "Introducción a las plataformas digitales institucionales para reconocer los recursos disponibles y orientarse sobre su uso.",
    platformName: "plataformas institucionales"
  },
  {
    id: "Q70zSO52DOI",
    title: "Capacitación: Plataforma Educa (Norma)",
    category: "Plataforma educativa",
    description:
      "Guía de capacitación sobre Educa (Norma), una de las plataformas educativas que utiliza la comunidad escolar.",
    platformName: "Educa",
    platformUrl: "https://normacolombia.ingeniat.com/login/tipo"
  },
  {
    id: "Jft8yF7D15I",
    title: "Explicación de inscripción al SENA (2024)",
    category: "Oportunidades de formación",
    description:
      "Orientación sobre el proceso de inscripción al SENA que se publicó para 2024. Las convocatorias y sus requisitos pueden cambiar.",
    platformName: "SENA"
  },
  {
    id: "e1_tmUvSosU",
    title: "Capacitación: Plataforma Sistema Saberes",
    category: "Plataforma académica",
    description:
      "Capacitación introductoria sobre Sistema Saberes, la plataforma académica institucional.",
    platformName: "Sistema Saberes",
    platformUrl: "https://auth.sistemasaberes.com/login/new"
  }
];

export default {
  name: "CapacitacionesView",
  data() {
    return {
      videos,
      selectedVideoId: videos[0].id
    };
  },
  computed: {
    selectedVideo() {
      return this.videos.find((video) => video.id === this.selectedVideoId);
    },
    selectedVideoIndex() {
      return this.videos.findIndex((video) => video.id === this.selectedVideoId);
    }
  }
};
</script>

<style scoped>
.training-page {
  --training-blue: #174a8b;
  --training-blue-dark: #0b2f5c;
  --training-blue-pale: #edf4ff;
  --training-green: #075b47;
  --training-green-pale: #eaf5ef;
  --training-ink: #183247;
  --training-muted: #607387;
  --training-line: #e3eaf1;
  max-width: 1440px;
  margin: 0 auto 2.5rem;
  padding: clamp(1rem, 3vw, 2.5rem);
  color: var(--training-ink);
  font-family: Arial, sans-serif;
}

.training-hero {
  position: relative;
  display: grid;
  min-height: 330px;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 0.55fr);
  align-items: center;
  overflow: hidden;
  padding: clamp(2rem, 6vw, 5rem);
  border-radius: 28px;
  color: #fff;
  background:
    radial-gradient(circle at 85% 22%, rgba(80, 207, 151, 0.28), transparent 28%),
    linear-gradient(118deg, var(--training-blue-dark), var(--training-blue) 70%, var(--training-green));
}

.training-hero__content {
  position: relative;
  z-index: 2;
  max-width: 700px;
}

.training-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 1.15rem;
  color: #c9f3dc;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.training-eyebrow span {
  font-size: 1.1rem;
}

.training-hero h1 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.6rem, 6vw, 5rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1;
}

.training-hero__intro {
  max-width: 570px;
  margin: 1.2rem 0 1.6rem;
  color: rgba(255, 255, 255, 0.84);
  font-size: clamp(1rem, 1.5vw, 1.15rem);
  line-height: 1.7;
}

.training-hero__cta {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  border-radius: 999px;
  color: var(--training-blue-dark);
  background: #d7f6e5;
  font-size: 0.88rem;
  font-weight: 700;
  text-decoration: none;
  transition: transform 160ms ease, background-color 160ms ease;
}

.training-hero__cta:hover {
  transform: translateY(-2px);
  color: var(--training-blue-dark);
  background: #fff;
}

.training-hero__visual {
  position: relative;
  display: grid;
  min-height: 230px;
  place-items: center;
}

.training-hero__orbit {
  position: absolute;
  display: block;
  border: 1px solid rgba(255, 255, 255, 0.23);
  border-radius: 50%;
}

.training-hero__orbit--one {
  width: 220px;
  height: 220px;
}

.training-hero__orbit--two {
  width: 165px;
  height: 165px;
}

.training-hero__play {
  position: relative;
  display: grid;
  width: 94px;
  height: 94px;
  place-items: center;
  padding-left: 0.35rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 50%;
  color: var(--training-blue-dark);
  background: #d7f6e5;
  box-shadow: 0 16px 38px rgba(2, 22, 42, 0.24);
  font-size: 2rem;
}

.training-hero__count {
  position: absolute;
  right: 0;
  bottom: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  color: rgba(255, 255, 255, 0.88);
  background: rgba(5, 37, 61, 0.28);
  font-size: 0.78rem;
}

.training-hero__count strong {
  color: #c9f3dc;
  font-size: 1.2rem;
}

.training-hero__spark {
  position: absolute;
  color: #c9f3dc;
  opacity: 0.75;
}

.training-hero__spark--one {
  top: 16%;
  right: 14%;
  font-size: 1.4rem;
}

.training-hero__spark--two {
  right: 44%;
  bottom: 18%;
  font-size: 0.85rem;
}

.training-library {
  padding: clamp(2rem, 5vw, 4rem) 0 1rem;
}

.training-library__intro {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.training-kicker {
  margin: 0 0 0.5rem;
  color: var(--training-green);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.training-library__intro h2 {
  margin: 0 0 0.55rem;
  color: var(--training-blue-dark);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.75rem, 3vw, 2.45rem);
  font-weight: 500;
  letter-spacing: -0.025em;
}

.training-library__intro p:not(.training-kicker) {
  max-width: 670px;
  margin: 0;
  color: var(--training-muted);
  font-size: 0.95rem;
  line-height: 1.65;
}

.training-channel-link {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.5rem;
  padding-bottom: 0.35rem;
  color: var(--training-green);
  font-size: 0.85rem;
  font-weight: 700;
  text-decoration: none;
}

.training-channel-link:hover {
  color: var(--training-blue);
  text-decoration: underline;
  text-underline-offset: 0.2rem;
}

.training-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(330px, 0.85fr);
  align-items: start;
  gap: 1.25rem;
}

.training-feature,
.training-playlist {
  min-width: 0;
  overflow: hidden;
  border-radius: 22px;
  background: #fff;
  box-shadow: 0 14px 40px rgba(11, 47, 92, 0.08);
}

.training-feature__player {
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: #09213d;
}

.training-feature__player iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.training-feature__details {
  padding: clamp(1.15rem, 3vw, 1.8rem);
}

.training-feature__meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.7rem;
  color: var(--training-green);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.training-feature__meta span:last-child {
  color: var(--training-muted);
}

.training-feature__details h3 {
  margin: 0 0 0.65rem;
  color: var(--training-blue-dark);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.3rem, 2vw, 1.8rem);
  font-weight: 500;
  line-height: 1.2;
}

.training-feature__details > p {
  margin: 0;
  color: var(--training-muted);
  font-size: 0.92rem;
  line-height: 1.7;
}

.training-feature__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1.15rem;
}

.training-feature__actions a {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 0.8rem;
  border-radius: 10px;
  color: var(--training-blue-dark);
  background: var(--training-blue-pale);
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
}

.training-feature__actions a:last-child:not(:first-child) {
  color: var(--training-green);
  background: var(--training-green-pale);
}

.training-feature__actions a:hover {
  filter: brightness(0.96);
}

.training-playlist {
  padding: 1.1rem;
}

.training-playlist__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.3rem 0.3rem 0.85rem;
}

.training-playlist__heading h3 {
  margin: 0;
  color: var(--training-blue-dark);
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.45rem;
  font-weight: 500;
}

.training-playlist__heading > span {
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border-radius: 50%;
  color: var(--training-green);
  background: var(--training-green-pale);
  font-size: 0.8rem;
  font-weight: 800;
}

.training-playlist__items {
  display: grid;
  gap: 0.5rem;
}

.training-video-card {
  display: grid;
  width: 100%;
  grid-template-columns: 112px minmax(0, 1fr);
  align-items: center;
  gap: 0.8rem;
  padding: 0.55rem;
  border: 0;
  border-radius: 15px;
  color: var(--training-ink);
  background: #fff;
  cursor: pointer;
  text-align: left;
  transition: background-color 150ms ease, transform 150ms ease;
}

.training-video-card:hover {
  transform: translateY(-1px);
  background: #f5f8fb;
}

.training-video-card--selected,
.training-video-card--selected:hover {
  background: var(--training-green-pale);
}

.training-video-card__thumbnail {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  border-radius: 10px;
  background: var(--training-blue-pale);
}

.training-video-card__thumbnail img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.training-video-card__play {
  position: absolute;
  right: 0.35rem;
  bottom: 0.35rem;
  display: grid;
  width: 1.7rem;
  height: 1.7rem;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: rgba(11, 47, 92, 0.88);
  font-size: 0.7rem;
}

.training-video-card__copy {
  display: grid;
  min-width: 0;
  gap: 0.3rem;
}

.training-video-card__category {
  overflow: hidden;
  color: var(--training-green);
  font-size: 0.61rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
}

.training-video-card__copy strong {
  display: -webkit-box;
  overflow: hidden;
  color: var(--training-blue-dark);
  font-size: 0.83rem;
  font-weight: 700;
  line-height: 1.35;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.training-video-card__description {
  display: -webkit-box;
  overflow: hidden;
  color: var(--training-muted);
  font-size: 0.68rem;
  line-height: 1.45;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.training-video-card__action {
  color: var(--training-muted);
  font-size: 0.68rem;
  font-weight: 700;
}

.training-video-card--selected .training-video-card__action {
  color: var(--training-green);
}

.training-note {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: start;
  gap: 1rem;
  margin-top: 1.25rem;
  padding: 1.2rem 1.4rem;
  border-radius: 16px;
  background: #fff8e9;
}

.training-note__icon {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border-radius: 50%;
  color: #8a5a00;
  background: #ffedc2;
  font-size: 1.15rem;
}

.training-note h3 {
  margin: 0 0 0.35rem;
  color: #594311;
  font-size: 0.9rem;
}

.training-note p {
  margin: 0;
  color: #6d5b31;
  font-size: 0.82rem;
  line-height: 1.65;
}

@media (max-width: 980px) {
  .training-hero {
    grid-template-columns: minmax(0, 1fr) 220px;
  }

  .training-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .training-playlist__items {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .training-page {
    padding: 0.75rem;
  }

  .training-hero {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr);
    padding: 2rem 1.3rem 1.5rem;
    border-radius: 20px;
  }

  .training-hero__visual {
    display: none;
  }

  .training-hero__spark--one {
    top: 1.3rem;
    right: 1.2rem;
  }

  .training-hero__spark--two {
    right: 1.8rem;
    bottom: 1.2rem;
  }

  .training-hero__cta {
    min-height: 42px;
  }

  .training-library {
    padding-top: 2rem;
  }

  .training-library__intro {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.85rem;
  }

  .training-layout {
    gap: 0.85rem;
  }

  .training-feature,
  .training-playlist {
    border-radius: 17px;
  }

  .training-playlist {
    padding: 0.8rem;
  }

  .training-playlist__items {
    grid-template-columns: minmax(0, 1fr);
  }

  .training-video-card {
    grid-template-columns: 100px minmax(0, 1fr);
  }

  .training-note {
    padding: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .training-hero__cta,
  .training-video-card {
    transition: none;
  }
}
</style>
