<template>
  <header class="site-heading">
    <div class="site-reading-shell">
      <div class="fp-page-head">
        <h1>{{ title }}</h1>
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps({
  title: { type: String, required: true }
})
</script>
