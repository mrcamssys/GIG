<template>
  <main class="institutional-page comunicados-page">
    <header class="rectoria-masthead">
      <RouterLink class="rectoria-masthead__brand" to="/" aria-label="Gimnasio Integral Guatiquía, inicio">
        <span class="rectoria-masthead__seal" aria-hidden="true">GIG</span>
        <span class="rectoria-masthead__name">
          Gimnasio Integral Guatiquía
          <small>Institución educativa · Bogotá</small>
        </span>
      </RouterLink>
      <span class="rectoria-masthead__section">Comunicados</span>
    </header>

    <div class="rectoria-page__rule" aria-hidden="true"></div>

    <section class="rectoria-hero comunicados-hero" aria-labelledby="comunicados-title">
      <div class="rectoria-hero__content">
        <nav class="rectoria-breadcrumb" aria-label="Ruta de navegación">
          <RouterLink to="/">Inicio</RouterLink>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Comunicados</span>
        </nav>
        <p class="rectoria-hero__eyebrow">Información institucional</p>
        <h1 id="comunicados-title">Noticias y orientaciones para nuestra comunidad.</h1>
        <p class="rectoria-hero__lead">
          Consulta las publicaciones recientes dirigidas a las familias y a la comunidad educativa.
        </p>
        <a class="rectoria-hero__action" href="#publicaciones">
          Ver publicaciones <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div class="rectoria-hero__mark" aria-hidden="true">
        <span>G</span>
        <small>GIMNASIO INTEGRAL<br>GUATIQUÍA</small>
      </div>
    </section>

    <div id="publicaciones" class="comunicados-content">
      <section class="college-section" aria-labelledby="publicaciones-title">
        <p class="college-section__eyebrow">Actualidad escolar</p>
        <h2 id="publicaciones-title">Publicaciones recientes</h2>
        <p class="college-section__lead">
          Los documentos se actualizan desde las carpetas institucionales de OneDrive.
          Selecciona una publicación para abrirla.
        </p>

        <p v-if="loading" class="comunicados-status" role="status">
          Cargando los comunicados más recientes…
        </p>

        <div v-else-if="error" class="comunicados-status comunicados-status--error" role="alert">
          <p>{{ error }}</p>
          <button type="button" @click="loadCommunications">Volver a intentar</button>
        </div>

        <p v-else-if="!folders.some((folder) => folder.documents.length)" class="comunicados-status">
          Todavía no hay comunicados publicados. Vuelve pronto para consultar las novedades.
        </p>

        <div v-else class="comunicados-grid" aria-label="Comunicados recientes">
          <article v-for="folder in folders" :key="folder.id" class="comunicados-card">
            <header class="comunicados-card__header">
              <span class="comunicados-card__icon icon-folder-open" aria-hidden="true"></span>
              <div>
                <h3>{{ folder.name }}</h3>
                <p>{{ folder.documents.length }} {{ folder.documents.length === 1 ? "documento" : "documentos" }}</p>
              </div>
            </header>

            <ul v-if="folder.documents.length" class="comunicados-documents">
              <li v-for="document in folder.documents" :key="document.id" class="comunicados-document">
                <span class="comunicados-document__icon icon-file-text" aria-hidden="true"></span>
                <div class="comunicados-document__details">
                  <a :href="document.webUrl" target="_blank" rel="noopener noreferrer">
                    {{ document.name }}
                    <span class="visually-hidden"> (se abre en OneDrive)</span>
                  </a>
                  <time :datetime="document.lastModifiedDateTime">
                    Actualizado {{ formatDate(document.lastModifiedDateTime) }}
                  </time>
                </div>
                <span class="icon-new-tab comunicados-document__link-icon" aria-hidden="true"></span>
              </li>
            </ul>
            <p v-else class="comunicados-card__empty">Aún no hay documentos en esta carpeta.</p>
          </article>
        </div>
      </section>
    </div>

    <div
      v-if="featuredDocument"
      class="comunicados-modal-backdrop"
      @click.self="closeFeatured"
      @keydown.esc.window="closeFeatured"
    >
      <section
        class="comunicados-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="comunicados-modal-title"
      >
        <button
          class="comunicados-modal__close"
          type="button"
          aria-label="Cerrar comunicado destacado"
          @click="closeFeatured"
        >×</button>
        <div class="comunicados-modal__banner">
          <img :src="asset('logos/logo.png')" alt="Escudo del Gimnasio Integral Guatiquía">
          <p>Gimnasio Integral Guatiquía</p>
          <span>Comunicado reciente</span>
        </div>
        <div class="comunicados-modal__body">
          <p class="comunicados-modal__eyebrow">{{ featuredDocument.folderName }}</p>
          <h2 id="comunicados-modal-title">{{ featuredDocument.name }}</h2>
          <p class="comunicados-modal__date">
            Publicado {{ formatDate(featuredDocument.lastModifiedDateTime) }}
          </p>
          <p class="comunicados-modal__intro">
            Consulta la información completa en el documento institucional.
          </p>
          <div class="comunicados-modal__actions">
            <a :href="featuredDocument.webUrl" target="_blank" rel="noopener noreferrer">
              Abrir documento <span aria-hidden="true">↗</span>
            </a>
            <button type="button" @click="closeFeatured">Seguir en comunicados</button>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script>
import "./colegio/institutional.css";

const DISMISSED_DOCUMENT_KEY = "gig-dismissed-featured-communication";

export default {
  name: "ComunicadosPage",
  data() {
    return { folders: [], loading: true, error: "", featuredDocument: null };
  },
  mounted() {
    this.loadCommunications();
  },
  methods: {
    asset(path) {
      return `${import.meta.env.BASE_URL}${path}`;
    },
    async loadCommunications() {
      this.loading = true;
      this.error = "";
      try {
        const result = await fetch("/.netlify/functions/comunicados");
        const payload = await result.json();
        if (!result.ok) throw new Error(payload.message || "No fue posible cargar los comunicados.");
        this.folders = payload.folders || [];
        this.showLatestCommunication();
      } catch (error) {
        this.error = error.message || "No fue posible cargar los comunicados.";
      } finally {
        this.loading = false;
      }
    },
    showLatestCommunication() {
      const latest = this.folders
        .flatMap((folder) => folder.documents.map((document) => ({ ...document, folderName: folder.name })))
        .sort((a, b) => new Date(b.lastModifiedDateTime) - new Date(a.lastModifiedDateTime))[0];
      if (!latest) return;

      let dismissedId = "";
      try {
        dismissedId = window.sessionStorage.getItem(DISMISSED_DOCUMENT_KEY) || "";
      } catch {
        dismissedId = "";
      }
      if (dismissedId !== latest.id) this.featuredDocument = latest;
    },
    closeFeatured() {
      if (this.featuredDocument) {
        try {
          window.sessionStorage.setItem(DISMISSED_DOCUMENT_KEY, this.featuredDocument.id);
        } catch {
          // The modal can still close when browser storage is unavailable.
        }
      }
      this.featuredDocument = null;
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
.comunicados-page {
  --comunicados-blue: #102a57;
  --comunicados-green: #087f5b;
}

.comunicados-hero {
  background-image:
    linear-gradient(112deg, rgba(16, 42, 87, 0.94), rgba(8, 127, 91, 0.82)),
    url("/fondos/pagina_principal.jpg");
  background-position: center, center 42%;
  background-size: cover;
}

.comunicados-hero .rectoria-hero__action {
  text-decoration: none;
}

.comunicados-content {
  padding: clamp(1.5rem, 4vw, 3.5rem);
}

.comunicados-content .college-section {
  max-width: 1100px;
  margin: 0 auto;
}

.comunicados-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.comunicados-card {
  overflow: hidden;
  border: 1px solid var(--college-line, #d7e2ee);
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(11, 47, 92, 0.07);
}

.comunicados-card__header {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 1.2rem;
  border-bottom: 1px solid var(--college-line, #d7e2ee);
  background: #f5f9fc;
}

.comunicados-card__icon {
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 50%;
  color: var(--comunicados-green);
  background: #e9f8ef;
  font-size: 1.15rem;
}

.comunicados-card h3 {
  margin: 0;
  color: var(--comunicados-blue);
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.25rem;
  font-weight: 500;
}

.comunicados-card__header p {
  margin: 0.25rem 0 0;
  color: #64758a;
  font-size: 0.82rem;
}

.comunicados-documents {
  margin: 0;
  padding: 0;
  list-style: none;
}

.comunicados-document {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.2rem;
  border-bottom: 1px solid #edf1f5;
}

.comunicados-document:last-child {
  border-bottom: 0;
}

.comunicados-document__icon {
  color: #3272a7;
  font-size: 1.2rem;
}

.comunicados-document__details {
  display: grid;
  min-width: 0;
  flex: 1;
  gap: 0.3rem;
}

.comunicados-document a {
  overflow-wrap: anywhere;
  color: var(--comunicados-blue);
  font-weight: 700;
  line-height: 1.4;
  text-decoration: none;
}

.comunicados-document a:hover,
.comunicados-document a:focus-visible {
  color: var(--comunicados-green);
  text-decoration: underline;
}

.comunicados-document time {
  color: #66788a;
  font-size: 0.8rem;
}

.comunicados-document__link-icon {
  color: #718397;
  font-size: 0.85rem;
}

.comunicados-card__empty,
.comunicados-status {
  margin: 0;
  padding: 1.2rem;
  border: 1px solid var(--college-line, #d7e2ee);
  border-radius: 12px;
  color: #40556a;
  background: #fff;
}

.comunicados-card__empty {
  border: 0;
  border-radius: 0;
  color: #66788a;
}

.comunicados-status--error {
  border-color: #e5b4b4;
  color: #842929;
}

.comunicados-status button {
  padding: 0.6rem 1rem;
  border: 0;
  border-radius: 8px;
  color: #fff;
  background: var(--comunicados-blue);
  cursor: pointer;
}

.comunicados-modal-backdrop {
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

.comunicados-modal {
  position: relative;
  width: min(100%, 650px);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 22px;
  background: #fff;
  box-shadow: 0 28px 85px rgba(0, 0, 0, 0.34);
  animation: comunicados-modal-in 180ms ease-out;
}

.comunicados-modal__close {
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

.comunicados-modal__banner {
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

.comunicados-modal__banner img {
  width: 3.5rem;
  height: 3.5rem;
  margin-bottom: 0.7rem;
  border: 2px solid rgba(255, 255, 255, 0.82);
  border-radius: 50%;
  object-fit: contain;
  background: #fff;
}

.comunicados-modal__banner p {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.4rem;
}

.comunicados-modal__banner span {
  margin-top: 0.3rem;
  color: #d8f0e4;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.comunicados-modal__body {
  padding: clamp(1.4rem, 5vw, 2.25rem);
}

.comunicados-modal__eyebrow {
  margin: 0 0 0.5rem;
  color: var(--comunicados-green);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.comunicados-modal h2 {
  margin: 0;
  color: var(--comunicados-blue);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.45rem, 4vw, 2rem);
  font-weight: 500;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.comunicados-modal__date,
.comunicados-modal__intro {
  color: #526579;
  line-height: 1.6;
}

.comunicados-modal__date {
  margin: 0.7rem 0 0;
  font-size: 0.84rem;
}

.comunicados-modal__intro {
  margin: 1rem 0 1.3rem;
}

.comunicados-modal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.comunicados-modal__actions a,
.comunicados-modal__actions button {
  display: inline-flex;
  min-height: 2.8rem;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  border: 1px solid var(--comunicados-blue);
  border-radius: 7px;
  color: var(--comunicados-blue);
  background: #fff;
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.comunicados-modal__actions a {
  color: #fff;
  background: var(--comunicados-blue);
}

@keyframes comunicados-modal-in {
  from { opacity: 0; transform: translateY(10px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@media (max-width: 760px) {
  .comunicados-grid {
    grid-template-columns: 1fr;
  }

  .comunicados-modal__actions > * {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .comunicados-modal {
    animation: none;
  }
}
</style>
