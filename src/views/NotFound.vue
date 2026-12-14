<template>
  <main class="not-found">
    <div class="fp-shell">
      <section class="fp-lattice fp-error-panel text-center mx-auto" aria-labelledby="not-found-title">
        <p class="fp-error-code mb-2" aria-hidden="true">404</p>
        <h1 id="not-found-title" class="h4 mb-2">页面未找到</h1>
        <p class="text-body-secondary mb-3">您访问的页面不存在或已被移除，请检查链接是否正确。</p>
        <RouterLink to="/" class="btn btn-primary fp-focus">
          <i class="bi bi-house me-1" aria-hidden="true"></i>返回首页
        </RouterLink>
      </section>
    </div>
  </main>
</template>
