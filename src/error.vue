<template>
  <main class="not-found">
    <div class="fp-shell">
      <section class="card fp-lattice fp-error-panel text-center mx-auto" aria-labelledby="not-found-title">
        <p class="fp-error-code mb-3" aria-hidden="true">{{ error.statusCode }}</p>
        <h1 id="not-found-title" class="fs-xl mb-3">{{ title }}</h1>
        <p class="fg-3 mb-5">{{ error.statusCode === 404 ? '您访问的页面不存在或已被移除，请检查链接是否正确。' : '请稍后重试。' }}</p>
        <a href="/" class="btn btn-solid theme-primary fp-focus">
          <i class="bi bi-house me-1" aria-hidden="true"></i>返回首页
        </a>
      </section>
    </div>
  </main>
</template>

<script setup>
const { error } = defineProps(['error'])
const title = error.statusCode === 404 ? '页面未找到' : '页面加载失败'
useSeoMeta({ title: title + ' - FlatpakCN', robots: 'noindex, follow' })
</script>
