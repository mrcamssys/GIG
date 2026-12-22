<template>
  <section class="home-gallery" aria-labelledby="home-gallery-title">
    <div class="home-gallery__heading">
      <div>
        <h2 id="home-gallery-title">La comunidad Gimnasta.</h2>
      </div>
      <div v-if="photos.length > visibleCount" class="home-gallery__controls" aria-label="Controles de galería">
        <button type="button" aria-label="Fotos anteriores" @click="move(-1)">←</button>
        <button type="button" aria-label="Fotos siguientes" @click="move(1)">→</button>
      </div>
    </div>

    <div v-if="loading" class="home-gallery__loading" role="status" aria-live="polite">
      <img :src="logoUrl()" alt="" class="home-gallery__loading-logo">
      <span>Cargando las fotos más recientes…</span>
    </div>
    <p v-else-if="error" class="home-gallery__status" role="status">No fue posible cargar la galería.</p>
    <p v-else-if="!photos.length" class="home-gallery__status">La galería no tiene fotos disponibles por el momento.</p>
    <div v-else class="home-gallery__grid" aria-live="polite">
      <Transition
        v-for="(photo, slot) in visiblePhotos"
        :key="slot"
        name="gallery-photo"
        mode="out-in"
      >
        <a
          :key="photo.id"
          class="home-gallery__photo"
          :href="photo.webUrl || photo.imageUrl || undefined"
          :target="photo.webUrl ? '_blank' : undefined"
          :rel="photo.webUrl ? 'noopener noreferrer' : undefined"
          :aria-label="`Abrir foto: ${photo.name}`"
        >
          <img
            :src="photo.imageUrl"
            :alt="photo.name"
            loading="lazy"
            @load="onImageLoad(photo, $event)"
            @error="onImageError(photo, $event)"
          >
        </a>
      </Transition>
    </div>
  </section>
</template>

<script>
const VISIBLE_COUNT = 3;

export default {
  name: "GaleriaInicio",
  data() {
    return {
      photos: [],
      currentIndex: 0,
      loading: true,
      error: false,
      timer: null,
      visibleCount: VISIBLE_COUNT
    };
  },
  computed: {
    visiblePhotos() {
      if (!this.photos.length) return [];
      const count = Math.min(this.visibleCount, this.photos.length);
      return Array.from({ length: count }, (_, offset) =>
        this.photos[(this.currentIndex + offset) % this.photos.length]
      );
    }
  },
  async mounted() {
    await this.loadPhotos();
    if (this.photos.length > this.visibleCount) {
      this.timer = window.setInterval(() => this.move(1), 5000);
    }
  },
  beforeUnmount() {
    window.clearInterval(this.timer);
  },
  methods: {
    logoUrl() {
      return `${import.meta.env.BASE_URL}logos/logo.png`;
    },
    async loadPhotos() {
      try {
        const response = await fetch("/.netlify/functions/comunicados");
        console.info("[Galería] Respuesta de comunicados:", response.status, response.statusText);
        if (!response.ok) {
          throw new Error(`La función de comunicados respondió ${response.status}`);
        }
        const payload = await response.json();
        const galleryPhotos = payload.gallery?.photos || [];
        console.info("[Galería] Datos recibidos:", {
          available: payload.gallery?.available,
          total: galleryPhotos.length,
          path: payload.gallery?.path
        });
        this.photos = galleryPhotos
          .filter((photo) => photo.imageUrl)
          .sort((a, b) => new Date(b.createdDateTime) - new Date(a.createdDateTime))
          .slice(0, 5);
        console.info("[Galería] Fotos listas para mostrar:", this.photos.map(({ name, imageUrl }) => ({ name, imageUrl })));
      } catch (error) {
        console.error("[Galería] Error al consultar la función de comunicados:", error);
        this.error = true;
      } finally {
        this.loading = false;
      }
    },
    move(direction) {
      if (!this.photos.length) return;
      this.currentIndex = (this.currentIndex + direction + this.photos.length) % this.photos.length;
    },
    onImageLoad(photo, event) {
      const image = event.currentTarget;
      console.info("[Galería] Imagen cargada:", {
        name: photo.name,
        url: photo.imageUrl,
        width: image.naturalWidth,
        height: image.naturalHeight
      });
    },
    onImageError(photo, event) {
      console.error("[Galería] Falló la carga de imagen:", {
        name: photo.name,
        url: photo.imageUrl,
        elementSrc: event.currentTarget.src
      });
    }
  }
};
</script>

<style scoped>
.home-gallery {
  padding: clamp(2rem, 6vw, 5rem) clamp(1.25rem, 7vw, 7rem);
  color: #102a57;
  background: #f4f7f6;
}

.home-gallery__heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  margin: 0 auto 1.5rem;
  max-width: 1200px;
}

.home-gallery__eyebrow {
  margin: 0 0 0.45rem;
  color: #087f5b;
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.home-gallery h2 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.7rem, 4vw, 2.7rem);
  font-weight: 500;
}

.home-gallery__controls {
  display: flex;
  gap: 0.5rem;
}

.home-gallery__controls button {
  width: 2.7rem;
  height: 2.7rem;
  border: 1px solid #102a57;
  border-radius: 50%;
  color: #102a57;
  background: transparent;
  font-size: 1.2rem;
  cursor: pointer;
}

.home-gallery__controls button:hover,
.home-gallery__controls button:focus-visible {
  color: #fff;
  background: #102a57;
}

.home-gallery__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto;
}

.home-gallery__loading {
  display: flex;
  min-height: 220px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  color: #526579;
}

.home-gallery__loading-logo {
  width: 4rem;
  height: 4rem;
  object-fit: contain;
  animation: gallery-logo-loading 1.4s ease-in-out infinite;
}

@keyframes gallery-logo-loading {
  0%, 100% { opacity: 0.55; transform: scale(0.94); }
  50% { opacity: 1; transform: scale(1); }
}

.home-gallery__photo {
  position: relative;
  display: block;
  min-height: 220px;
  overflow: hidden;
  border-radius: 12px;
  color: #fff;
  background: #dce5e1;
  aspect-ratio: 4 / 3;
}

.gallery-photo-enter-active,
.gallery-photo-leave-active {
  transition: opacity 500ms ease, transform 500ms ease;
}

.gallery-photo-enter-from {
  opacity: 0;
  transform: translateX(36px);
}

.gallery-photo-leave-to {
  opacity: 0;
  transform: translateX(-36px);
}

.home-gallery__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 250ms ease;
}

.home-gallery__photo:hover img {
  transform: scale(1.04);
}

.home-gallery__status {
  max-width: 1200px;
  margin: 1rem auto 0;
  color: #526579;
}

@media (max-width: 760px) {
  .home-gallery__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .home-gallery__photo:last-child:nth-child(odd) {
    display: none;
  }
}

@media (max-width: 480px) {
  .home-gallery__grid {
    grid-template-columns: 1fr;
  }

  .home-gallery__photo:not(:first-child) {
    display: none;
  }

  .home-gallery__photo {
    min-height: 200px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-photo-enter-active,
  .gallery-photo-leave-active,
  .home-gallery__loading-logo {
    transition: none;
    animation: none;
  }

  .home-gallery__photo img {
    transition: none;
  }
}
</style>
