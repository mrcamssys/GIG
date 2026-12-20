<template>
  <section class="site-frame-page">
    <iframe title="Blog institucional" :src="url"></iframe>
  </section>
</template>

<script>
export default {
  name: "plataformas",
  data() {
    return {
      url:"http://gimnasioguatiquia.42web.io/",
    };
  },
  created() {
    if (this.$route.params.url != null) {
      this.url = "http://gimnasioguatiquia.42web.io/?" + this.$route.params.url;
    }
  }
};
</script>
