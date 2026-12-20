<template>
  <section class="route-status-page" :class="{ 'route-status-page--development': isDevelopment }">
    <div class="route-status-card">
      <span
        class="route-status-card__icon"
        :class="isDevelopment ? 'icon-lifebuoy' : 'icon-file-text'"
        aria-hidden="true"
      ></span>
      <p class="route-status-card__eyebrow">
        {{ isDevelopment ? "SECCIÓN EN DESARROLLO" : "ERROR 404" }}
      </p>
      <h1>{{ heading }}</h1>
      <p class="route-status-card__message">{{ message }}</p>
      <div class="route-status-card__actions">
        <RouterLink class="route-status-card__primary" to="/">
          Volver al inicio
        </RouterLink>
        <RouterLink v-if="!isDevelopment" class="route-status-card__secondary" to="/colegio">
          Explorar el colegio
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "RouteStatusPage",
  computed: {
    isDevelopment() {
      return this.$route.meta.status === "development";
    },
    heading() {
      return this.isDevelopment
        ? "Estamos preparando esta sección."
        : "No encontramos esta página.";
    },
    message() {
      return this.isDevelopment
        ? "Pronto encontrarás aquí información completa sobre nuestras sedes. Mientras tanto, puedes explorar las demás secciones del colegio."
        : "El enlace puede estar desactualizado o la dirección puede tener un error. Vuelve al inicio para continuar navegando.";
    }
  }
};
</script>

<style scoped>
.route-status-page {
  --status-blue: #0b2f5c;
  --status-green: #075b47;
  --status-muted: #607387;
  display: grid;
  min-height: min(68vh, 680px);
  place-items: center;
  padding: clamp(1.25rem, 5vw, 3.5rem);
  background:
    radial-gradient(circle at 15% 15%, rgba(23, 74, 139, 0.08), transparent 28%),
    radial-gradient(circle at 90% 85%, rgba(7, 91, 71, 0.08), transparent 28%);
  font-family: Arial, sans-serif;
}

.route-status-card {
  position: relative;
  width: min(100%, 720px);
  overflow: hidden;
  padding: clamp(2rem, 6vw, 4rem);
  border-radius: 26px;
  background: #fff;
  box-shadow: 0 20px 55px rgba(11, 47, 92, 0.12);
  text-align: center;
}

.route-status-card::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 6px;
  background: linear-gradient(90deg, var(--status-blue), #4a8dca, var(--status-green));
  content: "";
}

.route-status-card__icon {
  display: grid;
  width: 4.5rem;
  height: 4.5rem;
  place-items: center;
  margin: 0 auto 1.2rem;
  border-radius: 50%;
  color: var(--status-blue);
  background: #edf4ff;
  font-size: 1.8rem;
}

.route-status-page--development .route-status-card__icon {
  color: var(--status-green);
  background: #eaf5ef;
}

.route-status-card__eyebrow {
  margin: 0 0 0.75rem;
  color: var(--status-green);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.13em;
}

.route-status-card h1 {
  margin: 0;
  color: var(--status-blue);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.12;
}

.route-status-card__message {
  max-width: 520px;
  margin: 1rem auto 1.6rem;
  color: var(--status-muted);
  font-size: 1rem;
  line-height: 1.7;
}

.route-status-card__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.7rem;
}

.route-status-card__primary,
.route-status-card__secondary {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  padding: 0.7rem 1rem;
  border-radius: 999px;
  font-size: 0.86rem;
  font-weight: 700;
  text-decoration: none;
  transition: transform 150ms ease, background-color 150ms ease;
}

.route-status-card__primary {
  color: #fff;
  background: var(--status-blue);
}

.route-status-card__primary:hover {
  transform: translateY(-2px);
  color: #fff;
  background: var(--status-green);
}

.route-status-card__secondary {
  color: var(--status-blue);
  background: #edf4ff;
}

.route-status-card__secondary:hover {
  transform: translateY(-2px);
  color: var(--status-blue);
  background: #e3edf8;
}

@media (max-width: 520px) {
  .route-status-page {
    min-height: 55vh;
    padding: 1rem 0.35rem;
  }

  .route-status-card {
    padding: 2rem 1.2rem;
    border-radius: 20px;
  }

  .route-status-card__actions {
    align-items: stretch;
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .route-status-card__primary,
  .route-status-card__secondary {
    transition: none;
  }
}
</style>
