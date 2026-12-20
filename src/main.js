import { createApp } from "vue";
import {
  BAlert,
  BButton,
  BCard,
  BCardBody,
  BCardHeader,
  BCardText,
  BCarousel,
  BCarouselSlide,
  BCol,
  BCollapse,
  BContainer,
  BForm,
  BFormGroup,
  BFormInput,
  BFormSelect,
  BFormTextarea,
  BImg,
  BListGroup,
  BListGroupItem,
  BModal,
  BNavItem,
  BNavbar,
  BNavbarBrand,
  BNavbarNav,
  BNavbarToggle,
  BOverlay,
  BRow,
  BTab,
  BTabs,
  createBootstrap
} from "bootstrap-vue-next";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-vue-next/dist/bootstrap-vue-next.css";
import App from "./App.vue";
import router from "./router";
import store from "./store";

const app = createApp(App);

app.use(createBootstrap());
const components = {
  BAlert,
  BButton,
  BCard,
  BCardBody,
  BCardHeader,
  BCardText,
  BCarousel,
  BCarouselSlide,
  BCol,
  BCollapse,
  BContainer,
  BForm,
  BFormGroup,
  BFormInput,
  BFormSelect,
  BFormTextarea,
  BImg,
  BListGroup,
  BListGroupItem,
  BModal,
  BNavItem,
  BNavbar,
  BNavbarBrand,
  BNavbarNav,
  BNavbarToggle,
  BOverlay,
  BRow,
  BTab,
  BTabs
};

Object.entries(components).forEach(([name, component]) => {
  app.component(name, component);
});
app.use(router);
app.use(store);
app.mount("#app");
