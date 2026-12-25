<template>
  <main class="not-found">
    <div class="fp-shell">
      <section class="fp-lattice fp-error-panel text-center mx-auto" aria-labelledby="not-found-title">
        <p class="fp-error-code mb-3" aria-hidden="true">404</p>
        <h1 id="not-found-title" class="fs-xl mb-3">页面未找到</h1>
        <p class="fg-3 mb-5">您访问的页面不存在或已被移除，请检查链接是否正确。</p>
        <RouterLink to="/" class="btn btn-solid theme-primary fp-focus">
          <i class="bi bi-house me-1" aria-hidden="true"></i>返回首页
        </RouterLink>
      </section>
    </div>
  </main>
</template>
