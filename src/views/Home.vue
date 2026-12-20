<template>
  <div class="home-view">
    <section class="home-hero" aria-labelledby="home-title">
      <img
        class="home-hero__photo"
        :src="baseUrl() + 'fondos/pagina_principal.jpg.jpg'"
        alt=""
        aria-hidden="true"
      >
      <div class="home-hero__shade"></div>
      <div class="home-hero__content">
        <p class="home-eyebrow">Comunidad educativa · Ciudad Bolívar, Bogotá</p>
        <h1 id="home-title">Formación integral para transformar nuestro entorno.</h1>
        <p class="home-hero__intro">
          Un proyecto educativo centrado en las personas, la convivencia y la
          construcción de una comunidad solidaria.
        </p>
        <div class="home-hero__actions">
          <RouterLink class="home-button home-button--primary" to="/colegio">
            Conoce el colegio
          </RouterLink>
          <RouterLink class="home-button home-button--outline" to="/nadmisiones">
            Información de admisiones
          </RouterLink>
        </div>
      </div>
      <span class="home-hero__signature" aria-hidden="true">GIG</span>
    </section>

    <section class="home-story" aria-labelledby="home-story-title">
      <div class="home-story__copy">
        <p class="home-eyebrow">Nuestro proyecto educativo</p>
        <h2 id="home-story-title">Aprender, convivir y crecer en comunidad.</h2>
        <p class="home-story__intro">
          El PEI del Gimnasio Integral Guatiquía propone una formación integral,
          con convivencia pacífica y estudiantes que desarrollan pensamiento
          analítico y crítico para participar en su entorno.
        </p>
        <div class="home-story__principles">
          <article>
            <span class="home-story__number">01</span>
            <div>
              <h3>Aprender haciendo</h3>
              <p>Equilibrar teoría y práctica para lograr aprendizajes significativos.</p>
            </div>
          </article>
          <article>
            <span class="home-story__number">02</span>
            <div>
              <h3>Crear en equipo</h3>
              <p>Desarrollar proyectos interdisciplinarios vinculados con las necesidades de la comunidad.</p>
            </div>
          </article>
          <article>
            <span class="home-story__number">03</span>
            <div>
              <h3>Formación con valores</h3>
              <p>Promover autonomía, colaboración, respeto y responsabilidad en la vida escolar.</p>
            </div>
          </article>
        </div>
        <RouterLink class="home-text-link" to="/colegio/1">
          Conoce el proyecto educativo <span aria-hidden="true">→</span>
        </RouterLink>
      </div>

      <div class="home-collage" aria-label="Estudiantes del Gimnasio Integral Guatiquía en actividades escolares">
        <figure class="home-collage__item home-collage__item--feature">
          <img :src="baseUrl() + 'fondos/honestidad.jpg'" alt="Estudiantes trabajan juntos en una actividad de aula." loading="lazy">
          <figcaption>Aprendizaje activo</figcaption>
        </figure>
        <figure class="home-collage__item home-collage__item--teamwork">
          <img :src="baseUrl() + 'fondos/equidad.jpg'" alt="Estudiantes colaboran alrededor de una actividad escolar." loading="lazy">
          <figcaption>Trabajo en equipo</figcaption>
        </figure>
        <figure class="home-collage__item home-collage__item--community">
          <img :src="baseUrl() + 'fondos/fondo.jpeg'" alt="Comunidad estudiantil participa en una actividad cultural." loading="lazy">
          <figcaption>Vida en comunidad</figcaption>
        </figure>
        <figure class="home-collage__item home-collage__item--classroom">
          <img :src="baseUrl() + 'fondos/respeto.jpg'" alt="Estudiantes comparten una experiencia de aprendizaje en el aula." loading="lazy">
          <figcaption>Convivencia escolar</figcaption>
        </figure>
        <figure class="home-collage__item home-collage__item--project">
          <img :src="baseUrl() + 'fondos/perseverancia.jpg'" alt="Estudiantes exploran y aprenden juntos al aire libre." loading="lazy">
          <figcaption>Aprender explorando</figcaption>
        </figure>
      </div>
    </section>

    <section class="home-directory" aria-labelledby="home-directory-title">
      <div class="home-section-heading">
        <p class="home-eyebrow">Explora el colegio</p>
        <h2 id="home-directory-title">Encuentra lo que necesitas.</h2>
      </div>
      <div class="home-link-grid">
        <RouterLink
          v-for="(link, index) in quickLinks"
          :key="link.to"
          class="home-link-card"
          :to="link.to"
        >
          <span class="home-link-card__number">{{ String(index + 1).padStart(2, "0") }}</span>
          <span
            class="home-link-card__icon"
            :class="link.icon"
            aria-hidden="true"
          ></span>
          <span class="home-link-card__title">{{ link.label }}</span>
          <span class="home-link-card__arrow" aria-hidden="true">↗</span>
        </RouterLink>
      </div>
      <article class="home-video" aria-labelledby="home-video-title">
        <div class="home-video__content">
          <p class="home-eyebrow">Videos institucionales</p>
          <h3 id="home-video-title">{{ selectedVideo.title }}</h3>
          <p>
            Selecciona un video de la lista para reproducirlo. La colección reúne
            actividades y contenidos publicados en el canal del colegio.
          </p>
          <a
            class="home-text-link"
            :href="`https://www.youtube.com/watch?v=${selectedVideo.id}`"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver video en YouTube <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="home-video__media">
          <div class="home-video__embed">
            <iframe
              :key="selectedVideo.id"
              :src="`https://www.youtube.com/embed/${selectedVideo.id}?rel=0`"
              :title="selectedVideo.title"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
          <div class="home-video__playlist" role="group" aria-label="Lista de videos institucionales">
            <button
              v-for="(video, index) in videos"
              :key="video.id"
              class="home-video__playlist-item"
              :class="{ 'is-selected': video.id === selectedVideoId }"
              type="button"
              :aria-pressed="video.id === selectedVideoId"
              @click="selectedVideoId = video.id"
            >
              <span class="home-video__playlist-number">{{ String(index + 1).padStart(2, "0") }}</span>
              <span>{{ video.title }}</span>
            </button>
          </div>
        </div>
      </article>
    </section>

    <section class="home-facebook" aria-labelledby="home-facebook-title">
      <div class="home-facebook__layout">
        <div class="home-facebook__content">
          <p class="home-eyebrow">Galería en Facebook</p>
          <h2 id="home-facebook-title">Proyectos y momentos de nuestra comunidad.</h2>
          <p>
            Mira esta publicación oficial con fotografías de la sustentación
            de proyectos de programación. Las imágenes permanecen alojadas en Facebook.
          </p>
          <a
            class="home-text-link"
            href="https://www.facebook.com/gimnasioguatiquia.edu.co/photos"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver más fotos en Facebook <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="home-facebook__embed">
          <iframe
            title="Publicación de Facebook sobre la sustentación de proyectos"
            src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fgimnasioguatiquia.edu.co%2Fposts%2Fpfbid0Sx3NZhBoPfSaxQNjqmxqbxNFMAt5cNrESThcxww3QrGMLujCCGPTmNzvKDBaT2M7l&show_text=true&width=500"
            width="500"
            height="760"
            loading="lazy"
            scrolling="no"
            frameborder="0"
            allow="encrypted-media"
          ></iframe>
        </div>
      </div>
    </section>

    <section class="home-community" aria-label="Admisiones">
      <article class="home-community__admissions">
        <p class="home-eyebrow">Admisiones</p>
        <h2>Inicia una nueva etapa con nosotros.</h2>
        <p>
          Consulta el proceso de inscripción o comunícate con el colegio para
          recibir orientación.
        </p>
        <div class="home-community__actions">
          <RouterLink class="home-text-link" to="/nadmisiones">
            Ver proceso de admisiones <span aria-hidden="true">→</span>
          </RouterLink>
          <a
            class="home-text-link"
            href="https://api.whatsapp.com/send?phone=573192098659&app=facebook&entry_point=page_cta&fbclid=IwAR3_JrkhZ3_PrRMcdBkXuKZ4cWh1PKDE2LEnfVQj82pzyS0C6oRpdlU0rIU"
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbenos por WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </section>

    <ComunicadoDestacado v-if="$route.path === '/'" />
  </div>
</template>

<script>
import ComunicadoDestacado from "../components/ComunicadoDestacado.vue";

const quickLinks = [
  { label: "El Colegio", to: "/colegio", icon: "icon-office" },
  { label: "Áreas del Saber", to: "/areas", icon: "icon-books" },
  { label: "Orientación y Psicología", to: "/escolares", icon: "icon-lifebuoy" },
  { label: "Comunicados", to: "/sedes", icon: "icon-file-text" },
  { label: "Admisiones", to: "/nadmisiones", icon: "icon-file-text" },
  { label: "Rectoría", to: "/rectoria", icon: "icon-user-tie" },
  { label: "Capacitaciones", to: "/plataformas", icon: "icon-display" },
  { label: "Block Institucional", to: "/blockinstitucional", icon: "icon-blog" }
];

const videos = [
  { id: "CYmHSfC73Bg", title: "Festival una Travesía por Colombia, parte 1" },
  { id: "xLz5i6re9Xg", title: "Festival una Travesía por Colombia, parte 2" },
  { id: "SYDWEPn4gyM", title: "Festival de Danza 2025, parte 3" },
  { id: "eVxDUGTOOOw", title: "Festival de Danza 2025, parte 4" },
  { id: "QDQN4JFzPas", title: "Bienvenidos al evento de Danza Institucional 2026" },
  { id: "moFh9-bA_cE", title: "Izada de bandera, Fiestas Patrias" },
  { id: "XcuEDLuzWWs", title: "Explicación de la plataforma Sistema Saberes" }
];

export default {
  name: "Home",
  components: {
    ComunicadoDestacado
  },
  data() {
    return {
      quickLinks,
      videos,
      selectedVideoId: videos[0].id
    };
  },
  computed: {
    selectedVideo() {
      return this.videos.find((video) => video.id === this.selectedVideoId);
    }
  },
  methods: {
    baseUrl() {
      return import.meta.env.BASE_URL;
    }
  }
};
</script>
