<template>
  <header class="site-header">
    <div class="site-header__topline">
      <div class="site-container site-header__topline-inner">
        <span>Institución educativa <span aria-hidden="true">·</span> Ciudad Bolívar, Bogotá</span>
        <div class="site-header__toplinks">
          <RouterLink to="/nadmisiones">Admisiones</RouterLink>
        </div>
      </div>
    </div>

    <div class="site-container site-header__brand-row">
      <RouterLink class="site-brand" to="/" aria-label="Gimnasio Integral Guatiquía, inicio" @click="closeMenu">
        <span class="site-brand__mark" aria-hidden="true">
          <img
            class="site-brand__logo"
            :src="baseUrl() + 'logos/logo.png'"
            alt=""
          >
        </span>
        <span class="site-brand__name">
          <strong>Gimnasio Integral Guatiquía</strong>
          <small>Formación integral · Comunidad educativa</small>
        </span>
      </RouterLink>

      <button
        class="site-menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="site-primary-navigation"
        @click="menuOpen = !menuOpen"
      >
        <span class="site-menu-toggle__icon" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
        <span>{{ menuOpen ? "Cerrar" : "Menú" }}</span>
      </button>

      <div class="site-header__actions" aria-label="Servicios en línea">
        <a
          v-for="tool in onlineTools"
          :key="tool.label"
          class="site-action-link"
          :href="tool.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ tool.label }}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>

    <nav
      id="site-primary-navigation"
      class="site-primary-nav"
      :class="{ 'site-primary-nav--open': menuOpen }"
      aria-label="Navegación principal"
    >
      <div class="site-container site-primary-nav__inner">
        <RouterLink
          v-for="link in primaryLinks"
          :key="link.to"
          class="site-primary-nav__link"
          :to="link.to"
          @click="closeMenu"
        >
          <span class="site-primary-nav__icon" :class="link.icon" aria-hidden="true"></span>
          {{ link.label }}
        </RouterLink>
        <a
          class="site-primary-nav__link"
          :href="correoInstitucional"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="site-primary-nav__icon icon-envelop" aria-hidden="true"></span>
          Correo Institucional
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  </header>
</template>

<script>
const primaryLinks = [
  { label: "El Colegio", to: "/colegio", icon: "icon-office" },
  { label: "Áreas del Saber", to: "/areas", icon: "icon-books" },
  { label: "Orientación y Psicología", to: "/escolares", icon: "icon-lifebuoy" },
  { label: "Comunicados", to: "/sedes", icon: "icon-file-text" },
  { label: "Admisiones", to: "/nadmisiones", icon: "icon-file-text" },
  { label: "Rectoría", to: "/rectoria", icon: "icon-user-tie" },
  { label: "Capacitaciones", to: "/plataformas", icon: "icon-display" },
  { label: "Block Institucional", to: "/blockinstitucional", icon: "icon-blog" }
];

const onlineTools = [
  {
    label: "Campus Virtual",
    href: "https://auth.sistemasaberes.com/login/new"
  },
  {
    label: "Plataforma EDUCA",
    href: "https://normacolombia.ingeniat.com/login/tipo"
  },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=573192098659&app=facebook&entry_point=page_cta&fbclid=IwAR3_JrkhZ3_PrRMcdBkXuKZ4cWh1PKDE2LEnfVQj82pzyS0C6oRpdlU0rIU"
  },
  {
    label: "Pago Virtual",
    href: "https://www.mipagoamigo.com/MPA_WebSite/ServicePayments/StartPayment"
  }
];

export default {
  name: "Menux",
  data() {
    return {
      menuOpen: false,
      primaryLinks,
      onlineTools,
      correoInstitucional:
        "https://login.microsoftonline.com/common/oauth2/authorize?client_id=00000002-0000-0ff1-ce00-000000000000&redirect_uri=https%3a%2f%2foutlook.office.com%2fowa%2f&resource=00000002-0000-0ff1-ce00-000000000000&response_mode=form_post&response_type=code+id_token&scope=openid&msafed=0&client-request-id=64be7ed2-0ce8-4fbc-a100-b7f0e3a939df&protectedtoken=true&domain_hint=gimnasioguatiquia.edu.co&nonce=637082168660821517.b621fb21-6bc1-48ec-a4fd-aa2e0d94e45b&state=FYvJDYAgEABBW7ANjkVYsJwFlsSEyMMY2xcfM_MaKYRYJ8tE2ikRcY82OcCE-DdA1BkdtOxAYS6gfOKiyLeqiBzbenj2Icv5bma8ZJ7rvKl31lwfXcYH&sso_reload=true"
    };
  },
  methods: {
    baseUrl() {
      return import.meta.env.BASE_URL;
    },
    closeMenu() {
      this.menuOpen = false;
    }
  }
};
</script>
