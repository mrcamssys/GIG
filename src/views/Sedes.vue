<template>
  <main class="sedes-page">
    <header class="sedes-hero">
      <span class="sedes-hero__icon icon-location2" aria-hidden="true"></span>
      <p class="sedes-eyebrow">INFORMACIÓN INSTITUCIONAL</p>
      <h1>Comunicados</h1>
      <p class="sedes-hero__intro">
        Consulta las publicaciones recientes para las familias y la comunidad educativa.
      </p>
    </header>

    <p v-if="loading" class="sedes-status" role="status">Cargando los comunicados más recientes…</p>

    <div v-else-if="error" class="sedes-status sedes-status--error" role="alert">
      <p>{{ error }}</p>
      <button type="button" @click="loadCommunications">Volver a intentar</button>
    </div>

    <p v-else-if="!folders.some((folder) => folder.documents.length)" class="sedes-status">
      Todavía no hay comunicados publicados. Vuelve pronto para consultar las novedades.
    </p>

    <section v-else class="sedes-grid" aria-label="Comunicados recientes">
      <article v-for="folder in folders" :key="folder.id" class="sedes-card">
        <header class="sedes-card__header">
          <span class="sedes-card__icon icon-folder-open" aria-hidden="true"></span>
          <div>
            <h2>{{ folder.name }}</h2>
            <p>{{ folder.documents.length }} {{ folder.documents.length === 1 ? "documento" : "documentos" }}</p>
          </div>
        </header>

        <ul v-if="folder.documents.length" class="sedes-documents">
          <li v-for="document in folder.documents" :key="document.id" class="sedes-document">
            <span class="sedes-document__icon icon-file-text" aria-hidden="true"></span>
            <div class="sedes-document__details">
              <a :href="document.webUrl" target="_blank" rel="noopener noreferrer">
                {{ document.name }}
                <span class="visually-hidden"> (se abre en OneDrive)</span>
              </a>
              <time :datetime="document.lastModifiedDateTime">
                Actualizado {{ formatDate(document.lastModifiedDateTime) }}
              </time>
            </div>
            <span class="icon-new-tab sedes-document__link-icon" aria-hidden="true"></span>
          </li>
        </ul>
        <p v-else class="sedes-card__empty">Aún no hay documentos en esta carpeta.</p>
      </article>
    </section>
  </main>
</template>

<script>
export default {
  name: "SedesPage",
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
        if (!result.ok) throw new Error(payload.message || "No fue posible cargar los comunicados.");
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
.sedes-page {
  --sedes-blue: #0b2f5c;
  --sedes-green: #075b47;
  min-height: 68vh;
  padding: clamp(1.5rem, 4vw, 3.5rem) clamp(1rem, 5vw, 5rem) 4rem;
  background: linear-gradient(180deg, #f3f7fb 0, #fff 420px);
  font-family: Arial, sans-serif;
}

.sedes-hero {
  max-width: 920px;
  margin: 0 auto 2rem;
  padding: clamp(2rem, 5vw, 3.5rem);
  border-radius: 24px;
  color: #fff;
  background: linear-gradient(115deg, rgba(8, 42, 83, 0.96), rgba(7, 91, 71, 0.9));
  box-shadow: 0 18px 45px rgba(11, 47, 92, 0.16);
}

.sedes-hero__icon {
  display: inline-grid;
  width: 3.2rem;
  height: 3.2rem;
  place-items: center;
  margin-bottom: 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.45);
  border-radius: 50%;
  font-size: 1.25rem;
}

.sedes-eyebrow {
  margin: 0 0 0.6rem;
  color: #c5eadb;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.15em;
}

.sedes-hero h1 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.2rem, 6vw, 3.8rem);
  font-weight: 500;
}

.sedes-hero__intro {
  max-width: 620px;
  margin: 0.8rem 0 0;
  color: #edf5f9;
  font-size: 1.05rem;
  line-height: 1.65;
}

.sedes-grid {
  display: grid;
  width: min(100%, 1080px);
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin: 0 auto;
}

.sedes-card {
  overflow: hidden;
  border: 1px solid #dce6ef;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 12px 32px rgba(11, 47, 92, 0.07);
}

.sedes-card__header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.4rem;
  border-bottom: 1px solid #e8eef3;
  background: #f8fbfd;
}

.sedes-card__icon {
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 12px;
  color: var(--sedes-green);
  background: #e8f4ed;
  font-size: 1.2rem;
}

.sedes-card h2 {
  margin: 0;
  color: var(--sedes-blue);
  font-size: 1.2rem;
}

.sedes-card__header p {
  margin: 0.3rem 0 0;
  color: #64758a;
  font-size: 0.85rem;
}

.sedes-documents {
  margin: 0;
  padding: 0;
  list-style: none;
}

.sedes-document {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #edf1f5;
}

.sedes-document:last-child {
  border-bottom: 0;
}

.sedes-document__icon {
  color: #3272a7;
  font-size: 1.2rem;
}

.sedes-document__details {
  display: grid;
  min-width: 0;
  flex: 1;
  gap: 0.3rem;
}

.sedes-document a {
  overflow-wrap: anywhere;
  color: var(--sedes-blue);
  font-weight: 700;
  line-height: 1.4;
  text-decoration: none;
}

.sedes-document a:hover,
.sedes-document a:focus-visible {
  color: var(--sedes-green);
  text-decoration: underline;
}

.sedes-document time {
  color: #66788a;
  font-size: 0.8rem;
}

.sedes-document__link-icon {
  color: #718397;
  font-size: 0.85rem;
}

.sedes-card__empty,
.sedes-status {
  width: min(100%, 920px);
  margin: 1.5rem auto;
  padding: 1.2rem 1.4rem;
  border: 1px solid #dce6ef;
  border-radius: 14px;
  color: #40556a;
  background: #fff;
}

.sedes-card__empty {
  width: auto;
  margin: 0;
  border: 0;
  border-radius: 0;
  color: #66788a;
}

.sedes-status--error {
  border-color: #e5b4b4;
  color: #842929;
}

.sedes-status button {
  padding: 0.6rem 1rem;
  border: 0;
  border-radius: 8px;
  color: #fff;
  background: var(--sedes-blue);
  cursor: pointer;
}

@media (max-width: 760px) {
  .sedes-grid {
    grid-template-columns: 1fr;
  }
}
</style>
