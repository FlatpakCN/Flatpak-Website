<template>
  <section class="hero-banner">
    <div class="container text-center">
      <h1>{{ title }}</h1>
      <div class="flatpak-logo"></div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Banner',
  props: {
    title: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped>
/* 顶部蓝色横幅样式 */
.hero-banner {
  background-color: #00449e;
  color: white;
  padding: 3rem 0;
  position: relative;
  overflow: hidden;
}

.hero-banner::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background: repeating-linear-gradient(
    90deg,
    rgba(255,255,255,0.1),
    rgba(255,255,255,0.1) 20px,
    transparent 20px,
    transparent 40px
  );
}

/* Flatpak Logo 样式 */
.flatpak-logo {
  font-size: 2.5rem;
  font-weight: bold;
  margin: 2rem 0;
  display: inline-flex;
  align-items: center;
}

.flatpak-logo::before {
  content: "";
  display: inline-block;
  width: 48px;
  height: 48px;
  background-image: url('@/assets/icons/Flatpak-White.svg');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center;
  margin-right: 0.5rem;
}

.flatpak-logo::after {
  content: "Flatpak";
}

</style>