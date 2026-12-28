<template>
  <section v-if="apps.length" aria-labelledby="showcase-title">
    <div class="fp-section-head">
      <h2 id="showcase-title">本周精选应用</h2>
      <a href="https://apps.flatpak.cn" target="_blank" rel="noopener" class="fp-section-link fp-focus">
        前往应用商店 <i class="bi bi-box-arrow-up-right" aria-hidden="true"></i>
      </a>
    </div>
    <div class="card home-showcase fp-lattice">
      <div class="d-flex flex-wrap gap-5">
        <a
          v-for="app in apps"
          :key="app.id"
          :href="`https://apps.flatpak.cn/app/${encodeURIComponent(app.id)}`"
          target="_blank"
          rel="noopener"
          class="app-link fp-focus"
          :title="app.name"
          :aria-label="app.name"
        >
          <span class="avatar app-icon-tile">
            <img :src="app.icon" alt="" loading="lazy" class="app-icon">
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const apps = ref([])

onMounted(async () => {
  try {
    const response = await fetch('https://api.flatpak.cn/api/v2/app-picks/app-of-the-week/')
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const { code, data } = await response.json()
    if (code !== 0 || !Array.isArray(data?.apps)) return
    apps.value = data.apps.flatMap(app => {
      const id = app?.app_id || app?.id
      return id ? [{ id, name: app.name || id, icon: app.icon }] : []
    })
  } catch (err) {
    console.warn('获取本周精选失败', err)
  }
})
</script>

<style scoped>
.home-showcase {
  padding: clamp(1rem, 2.4vw, 1.5rem);
}

.app-link {
  display: inline-block;
  border-radius: var(--fp-panel-radius);
  text-decoration: none;
}

.app-icon-tile {
  --bs-avatar-size: clamp(3rem, 8vw, 4rem);
  --bs-avatar-border-radius: var(--fp-panel-radius);
  --bs-avatar-bg: var(--fp-canvas);
  border: 1px solid var(--fp-border);
  transition: background-color 0.15s ease;
}

.app-link:hover .app-icon-tile {
  background: var(--fp-tint);
}

.app-icon {
  width: 65%;
  height: 65%;
  object-fit: contain;
}

</style>
