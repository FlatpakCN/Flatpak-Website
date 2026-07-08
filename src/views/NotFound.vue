<template>
  <div class="not-found">
    <section class="py-5">
      <div class="container text-center">
        <div class="row justify-content-center">
          <div class="col-lg-6">
            <h1 class="display-1 fw-bold text-primary mb-0">404</h1>
            <div class="mb-4" style="font-size: 4rem;">🔍</div>
            <h2 class="mb-3">页面未找到</h2>
            <p class="text-muted mb-4">您访问的页面不存在或已被移除，请检查链接是否正确。</p>
            <router-link to="/" class="btn btn-primary btn-lg">
              <i class="bi bi-house me-2"></i>返回首页
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'NotFound'
}
</script>

<style scoped>
.not-found {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
