<template>
  <div
    v-if="document"
    class="featured-communication-backdrop"
    @click.self="close"
    @keydown.esc.window="close"
  >
    <section
      class="featured-communication"
      role="dialog"
      aria-modal="true"
      aria-labelledby="featured-communication-title"
    >
      <button
        class="featured-communication__close"
        type="button"
        aria-label="Cerrar comunicado destacado"
        @click="close"
      >×</button>
      <div class="featured-communication__banner">
        <img :src="asset('logos/logo.png')" alt="Escudo del Gimnasio Integral Guatiquía">
        <p>Gimnasio Integral Guatiquía</p>
        <span>Comunicado reciente</span>
      </div>
      <div class="featured-communication__body">
        <p class="featured-communication__eyebrow">{{ document.folderName }}</p>
        <h2 id="featured-communication-title">{{ document.name }}</h2>
        <p class="featured-communication__date">Publicado {{ formatDate(document.lastModifiedDateTime) }}</p>
        <p class="featured-communication__intro">
          Consulta la información completa en el documento institucional.
        </p>
        <div class="featured-communication__actions">
          <a :href="document.webUrl" target="_blank" rel="noopener noreferrer">
            Abrir documento <span aria-hidden="true">↗</span>
          </a>
          <button type="button" @click="close">Seguir en el sitio</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "ComunicadoDestacado",
  data() {
    return { document: null };
  },
  mounted() {
    this.loadLatestCommunication();
  },
  methods: {
    asset(path) {
      return `${import.meta.env.BASE_URL}${path}`;
    },
    async loadLatestCommunication() {
      try {
        const response = await fetch("/.netlify/functions/comunicados");
        if (!response.ok) return;
        const { folders = [] } = await response.json();
        this.document = folders
          .flatMap((folder) => (folder.documents || []).map((item) => ({ ...item, folderName: folder.name })))
          .sort((a, b) => new Date(b.lastModifiedDateTime) - new Date(a.lastModifiedDateTime))[0] || null;
      } catch {
        this.document = null;
      }
    },
    close() {
      this.document = null;
    },
    formatDate(value) {
      if (!value) return "";
      return new Intl.DateTimeFormat("es-CO", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(new Date(value));
    }
  }
};
</script>

<style scoped>
.featured-communication-backdrop {
  position: fixed;
  z-index: 2000;
  inset: 0;
  display: grid;
  overflow-y: auto;
  place-items: center;
  padding: 1rem;
  background: rgba(5, 20, 39, 0.72);
  backdrop-filter: blur(5px);
}

.featured-communication {
  position: relative;
  width: min(100%, 650px);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 22px;
  background: #fff;
  box-shadow: 0 28px 85px rgba(0, 0, 0, 0.34);
  animation: featured-communication-in 180ms ease-out;
}

.featured-communication__close {
  position: absolute;
  z-index: 2;
  top: 0.85rem;
  right: 0.85rem;
  display: grid;
  width: 2.4rem;
  height: 2.4rem;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.65);
  border-radius: 50%;
  color: #fff;
  background: rgba(8, 30, 56, 0.6);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}

.featured-communication__banner {
  display: flex;
  min-height: 190px;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-end;
  padding: 1.6rem 2rem;
  color: #fff;
  background-image:
    linear-gradient(90deg, rgba(10, 39, 78, 0.92), rgba(7, 91, 71, 0.7)),
    url("/fondos/pagina_principal.jpg");
  background-position: center, center 40%;
  background-size: cover;
}

.featured-communication__banner img {
  width: 3.5rem;
  height: 3.5rem;
  margin-bottom: 0.7rem;
  border: 2px solid rgba(255, 255, 255, 0.82);
  border-radius: 50%;
  object-fit: contain;
  background: #fff;
}

.featured-communication__banner p {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.4rem;
}

.featured-communication__banner span {
  margin-top: 0.3rem;
  color: #d8f0e4;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.featured-communication__body {
  padding: clamp(1.4rem, 5vw, 2.25rem);
}

.featured-communication__eyebrow {
  margin: 0 0 0.5rem;
  color: #087f5b;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.featured-communication h2 {
  margin: 0;
  color: #102a57;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.45rem, 4vw, 2rem);
  font-weight: 500;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.featured-communication__date,
.featured-communication__intro {
  color: #526579;
  line-height: 1.6;
}

.featured-communication__date {
  margin: 0.7rem 0 0;
  font-size: 0.84rem;
}

.featured-communication__intro {
  margin: 1rem 0 1.3rem;
}

.featured-communication__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.featured-communication__actions a,
.featured-communication__actions button {
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  border: 1px solid #102a57;
  border-radius: 7px;
  color: #102a57;
  background: #fff;
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.featured-communication__actions a {
  color: #fff;
  background: #102a57;
}

@keyframes featured-communication-in {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@media (max-width: 760px) {
  .featured-communication__actions > * {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .featured-communication {
    animation: none;
  }
}
</style>
