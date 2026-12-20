import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home
  },
  {
    path: "/secciones/:id",
    name: "Home2",
    component: Home
  },
  {
    path: "/colegio",
    name: "colegio",
    component: () => import("../views/Colegio.vue")
  },
  {
    path: "/colegio/:id",
    name: "colegioSecciones",
    component: () => import("../views/Colegio.vue")
  },
  {
    path: "/areas",
    name: "areas",
    component: () => import("../views/Areas.vue")
  },
  {
    path: "/escolares",
    name: "escolares",
    component: () => import("../views/Escolares.vue")
  },
  {
    path: "/sedes",
    name: "sedes",
    meta: { title: "sedes", requiresAuth: false },
    component: () => import("../views/Sedes.vue")
  },
  {
    path: "/nadmisiones",
    name: "nadmisiones",
    component: () => import("../views/Nadmisiones.vue")
  },
  {
    path: "/rectoria",
    name: "rectoria",
    component: () => import("../views/Rectoria.vue")
  },
  {
    path: "/contactos",
    name: "contactos",
    component: () => import("../views/Contactos.vue")
  },
  {
    path: "/plataformas",
    name: "plataformas",
    meta: { title: "Saberes", requiresAuth: false },
    component: () => import("../views/Plataformas.vue")
  },
  {
    path: "/blockinstitucional",
    name: "block GIG",
    component: () => import("../views/pagovirtual.vue")
  },
  {
    path: "/blockinstitucional/:url",
    name: "block GIG url",
    component: () => import("../views/pagovirtual.vue")
  },

];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
