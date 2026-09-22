<template>
  <div class="auth-callback-page d-flex align-items-center justify-content-center">
    <div class="text-center">
      <template v-if="error">
        <i class="bi bi-x-circle text-danger display-4"></i>
        <h2 class="h5 mt-3">登录失败</h2>
        <p class="text-body-secondary">{{ error }}</p>
        <router-link to="/" class="btn btn-primary">返回首页</router-link>
      </template>
      <template v-else>
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">正在登录...</span>
        </div>
        <p class="mt-3 text-body-secondary">正在完成登录...</p>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getClient, refreshAuth } from '../services/logto.js'

const error = ref('')

onMounted(async () => {
  try {
    // 登录回调处理：换取 token；若登录时带了 postRedirectUri，SDK 会自动跳回原页面
    await getClient().handleSignInCallback(window.location.href)
    await refreshAuth()
  } catch (e) {
    // 没有进行中的登录会话（如直接访问本页）时静默回首页
    error.value = e?.message || '未知错误'
  }
})
</script>

<style scoped>
.auth-callback-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #00449e 0%, #0f3460 100%);
  color: #fff;
}
.text-body-secondary {
  color: rgba(255, 255, 255, 0.75) !important;
}
</style>
