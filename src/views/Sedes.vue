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
                  <time :datetime="document.createdDateTime">
                    Subido {{ formatDate(document.createdDateTime) }}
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

  </main>
</template>

<script>
import "./colegio/institutional.css";

export default {
  name: "ComunicadosPage",
  data() {
    return { folders: [], loading: true, error: "" };
  },
  mounted() {
    this.loadCommunications();
  },
  methods: {
    async loadCommunications() {
      this.loading = true;
      this.error = "";
      try {
        const result = await fetch("/.netlify/functions/comunicados");
        const payload = await result.json();
        if (!result.ok) {
          console.error("[Comunicados] Falló la función:", result.status, payload.diagnostic || payload.message);
          throw new Error(payload.message || "No fue posible cargar los comunicados.");
        }
        this.folders = payload.folders || [];
      } catch (error) {
        this.error = error.message || "No fue posible cargar los comunicados.";
      } finally {
        this.loading = false;
      }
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

@media (max-width: 760px) {
  .comunicados-grid {
    grid-template-columns: 1fr;
  }
}
</style>
