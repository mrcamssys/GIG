<template>
  <footer class="page-footer site-footer font-small">

    <div class="site-footer__resources">
      <div class="container text-left">
        <div class="site-footer__resources-heading">
          <h2><b-icon icon="backpack-fill" aria-hidden="true"></b-icon> Recursos gratuitos para aprender</h2>
          <p>Herramientas para estudiar, practicar y descubrir nuevos temas.</p>
        </div>
        <div class="row justify-content-center">
          <div class="col-md-12 d-flex flex-wrap align-items-stretch justify-content-center gap-3">
            <a
              v-for="resource in resources"
              :key="resource.label"
              class="site-footer__resource-link"
              :style="{ '--resource-color': resource.color }"
              :href="resource.href"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="site-footer__resource-icon" aria-hidden="true">
                <b-icon :icon="resource.icon" font-scale="1.25"></b-icon>
              </span>
              <span class="site-footer__resource-label">
                <strong>{{ resource.label }}</strong>
                <small>{{ resource.description }}</small>
              </span>
              <span class="site-footer__resource-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>

<div class="site-footer__main text-white">
  <!-- Grid container -->
  <div class="container">

    <!-- Section: Links -->
    <section class="">
      <!--Grid row-->
      <div class="row">
        <!--Grid column-->
        <div class="col-lg-3 col-md-6 mb-4 mb-md-0">
          <!-- <h5 class="text-uppercase">Links</h5> -->

          <h3><span class="icon icon-phone" aria-hidden="true"></span> Contacto:</h3>
          - Fijo : (601)7151827 <br>
          - Movil : 3192098659 <hr>
          <h5>Direcciones :</h5>
          <ul class="list-unstyled mb-0 mr-1">
            <li>* Sede principal A. Calle 59 A sur No. 45 D -02/08  Bogotá D.C.</li>
            <li>* Sede B. Calle 59 A sur No. 46 – 27. </li>
            <li>* Sede C. Carrera 47 No 59 A – 18 sur.</li>
          </ul>

        </div>
        <!--Grid column-->

        <!--Grid column-->
        <div class="col-lg-3 col-md-6 mb-4 mb-md-0">
          <h3><span class="icon icon-books" aria-hidden="true"></span> Servicios:</h3>
La institución presta unos servicios extracurriculares aprovechando el tiempo libre de los estudiantes como lo son:
          <ul class="list-unstyled mb-0">
            <li> * Artes (música).</li>
            <li>* Deporte (Artes marciales – Hapkido).</li>
            <li>* Idioma Extrangero (ingles).</li>
            <li>* Gimnasia.</li>
          </ul>
        </div>
        <!--Grid column-->

        <!--Grid column-->
        <div class="col-lg-3 col-md-6 mb-4 mb-md-0">
          <h3><span class="icon icon-heart" aria-hidden="true"></span> Bienestar Institucional: </h3>

Pensando en el bienestar de toda la comunidad, nuestra institución presta los servicios de :

          <ul class="list-unstyled mb-0">
            <li>* Psico - orientación.</li>
            <li>* Fonoaudiología </li>
            <li>* Biblioteca</li>
            <li>* Escuela de padres</li>
            <li>* Tienda escolar</li>
            <li>* Sala de informática</li>
          </ul>
        </div>
        <!--Grid column-->

        <!--Grid column-->
        <div class="col-lg-3 col-md-6 mb-4 mb-md-0">
          <h3>Mapa Ubicación:</h3>

<iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7954.199772910398!2d-74.152585!3d4.576077!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x77a1ed68f6298897!2sGimnasio%20Integral%20Guatiquia!5e0!3m2!1ses-419!2sco!4v1648965460672!5m2!1ses-419!2sco" width="100%" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

        </div>
        <!--Grid column-->
      </div>
      <!--Grid row-->
    </section>
    <!-- Section: Links -->
  </div>
  <!-- Grid container -->

  <!-- Copyright -->
  <div class="site-footer__bottom p-3">
    <div class="container">
      <section class="">
        <div class="row">
          <div class="col-lg-4 col-md-6 mb-4 mb-md-0">
            <small>
            <b>Secretaria General:</b><br>
              <a href="smb://soporteadministrativo@gimnasioguatiquia.edu.co">soporteadministrativo@gimnasioguatiquia.edu.co</a><br>
              horario Atención: 6:30 AM a 2:20PM -- lunes a viernes.<br>
            </small>
          </div>

          <div class="col-lg-4 col-md-6 mb-4 mb-md-0">
            <small>
              <b>© Copyright: Gimnasio Integral Guatiquia 2026.</b><br>
              Desarrollo: Lic. Carlos A. Moreno S. <br>
              informacion: <a href="https://www.linkedin.com/in/carlos-arturo-moreno-susatama-36069955" target="_blank" rel="noopener noreferrer">Linkedin Contacto</a>
            </small>
          </div>

          <div class="contenedor-imagenes col-lg-4 col-md-6 mb-4 mb-md-0">
            <img  :src="baseUrl()+'logos/loder.png'" class="logo" style="width: 90px;"/>
            <img :src="baseUrl()+'logos/minedu.png'" />
          </div>
        </div>
      </section>
    </div>
  </div>
  <!-- Copyright -->
</div>
<!-- Footer -->

  </footer>
</template>

<script>
export default {
  name: "FooterPage",
  data(){
    return{
      resources: [
        {
          label: "Khan Academy",
          description: "Matemáticas, ciencias y más",
          href: "https://es.khanacademy.org/",
          icon: "calculator-fill",
          color: "#138b72"
        },
        {
          label: "PhET",
          description: "Simulaciones de ciencias",
          href: "https://phet.colorado.edu/es/simulations/browse",
          icon: "lightning-charge-fill",
          color: "#db8b19"
        },
        {
          label: "Duolingo",
          description: "Práctica de idiomas",
          href: "https://es.duolingo.com/",
          icon: "translate",
          color: "#58a700"
        },
        {
          label: "Scratch",
          description: "Crea historias y juegos",
          href: "https://scratch.mit.edu/",
          icon: "code-slash",
          color: "#e76f31"
        },
        {
          label: "Code.org",
          description: "Aprende programación",
          href: "https://code.org/",
          icon: "laptop-fill",
          color: "#2b78c5"
        },
        {
          label: "Tinkercad",
          description: "Diseño 3D y circuitos",
          href: "https://www.tinkercad.com/",
          icon: "box-seam-fill",
          color: "#7c58b5"
        },
        {
          label: "BibloRed",
          description: "Libros y recursos de lectura",
          href: "https://www.biblored.gov.co/BibloRed-en-mi-Casa",
          icon: "book-half",
          color: "#c96b26"
        },
        {
          label: "Colombia Aprende",
          description: "Contenidos educativos",
          href: "https://www.colombiaaprende.edu.co/",
          icon: "mortarboard-fill",
          color: "#b93232"
        },
        {
          label: "MinTIC",
          description: "Recursos para aprender tecnología",
          href: "https://www.mintic.gov.co/portal/inicio/Atencion-al-Publico/Informacion-para/Sector-Academico/",
          icon: "globe2",
          color: "#174a8b"
        },
      ]
    }
  },
  methods: {
    baseUrl() {
			return import.meta.env.BASE_URL;
		}
  }

};
</script>

<style scoped>
.page-footer {
  position: relative;
  z-index: 0;
  width: 100%;
  margin-bottom: 0;
}

.contenedor-imagenes img:first-child {
  margin-right: 10px;
}

.site-footer__resources :deep(.container) {
  max-width: 1320px;
}

.site-footer__resource-link {
  width: min(100%, 245px);
  min-height: 76px;
  justify-content: space-between;
  border-radius: 10px;
  box-shadow: 0 5px 14px rgba(11, 47, 92, 0.08);
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease, background-color 180ms ease;
}

.site-footer__resource-icon {
  display: grid;
  width: 38px;
  height: 38px;
  flex: 0 0 38px;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: var(--resource-color, var(--gig-green));
  box-shadow: 0 4px 10px rgba(7, 91, 71, 0.24);
}

.site-footer__resource-label {
  flex: 1;
  text-align: left;
  line-height: 1.2;
}

.site-footer__resource-label strong,
.site-footer__resource-label small {
  display: block;
}

.site-footer__resource-label small {
  margin-top: 0.3rem;
  color: var(--gig-muted);
  font-size: 0.76rem;
}

.site-footer__resource-arrow {
  color: var(--gig-blue);
  font-size: 0.9rem;
  transition: transform 180ms ease;
}

.site-footer__resources-heading {
  margin: 0 auto 1.25rem;
  text-align: center;
}

.site-footer__resources-heading h2 {
  margin-bottom: 0.35rem;
  color: var(--gig-blue-dark);
  font-size: 1.35rem;
}

.site-footer__resources-heading p {
  margin-bottom: 0;
  color: var(--gig-muted);
}

.site-footer__resource-link:hover {
  transform: translateY(-3px);
  box-shadow: 0 9px 20px rgba(11, 47, 92, 0.16);
}

.site-footer__resource-link:hover .site-footer__resource-arrow {
  transform: translate(2px, -2px);
}

.site-footer__resource-link:focus-visible {
  outline: 3px solid #8bc7a8;
  outline-offset: 3px;
}

</style>
