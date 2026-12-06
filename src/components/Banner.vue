<template>
  <header class="site-heading container-xl py-3 pt-md-4">
    <div class="fp-panel site-heading__panel">
      <h1 class="mb-0">{{ title }}</h1>
    </div>
  </header>
</template>

<script setup>
defineProps({
  title: { type: String, required: true }
})
</script>

<style scoped>
.site-heading__panel {
  padding: clamp(1rem, 3vw, 2rem);
  background: var(--fp-tint);
}

.site-heading h1 {
  color: var(--fp-ink);
  font-size: var(--fp-heading-size);
  font-weight: 700;
}
</style>
