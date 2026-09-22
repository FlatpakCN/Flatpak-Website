<template>
  <div class="auth-callback-page d-flex align-items-center justify-content-center">
    <div class="text-center">
      <template v-if="error">
        <i class="bi bi-x-circle text-danger display-4"></i>
        <h2 class="h5 mt-3">登录失败</h2>
        <p class="text-body-secondary" style="white-space: pre-line;">{{ error }}</p>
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
import { getClient, refreshAuth, ensureBackendSession, consumePostRedirect } from '../services/logto.js'

const error = ref('')

/** 组合完整错误信息（含 Logto 重定向回传的 error / error_description） */
function describeError(e) {
  // LogtoError：e.data 为 OidcError { error, errorDescription }（授权端点回传的失败原因）
  const oidc = e?.data
  if (oidc?.error) {
    return `${e.message}\n${oidc.error}${oidc.errorDescription ? `：${oidc.errorDescription}` : ''}`
  }
  // LogtoRequestError：携带服务端错误码
  if (e?.code) return `${e.code}：${e.message}`
  return e?.message || '未知错误'
}

onMounted(async () => {
  try {
    // 登录回调处理：换取 token（未传 postRedirectUri，SDK 不会自动跳转，由本页控制时序）
    await getClient().handleSignInCallback(window.location.href)
    // 先把登录态落到后端共享会话（父域 Cookie，供跨站同步），再刷新全局登录状态
    await ensureBackendSession()
    await refreshAuth()
    // 会话建立完成后跳回登录前页面（整页加载，refreshAuth 会以 Cookie 重新确认登录态）
    window.location.replace(consumePostRedirect() || '/')
  } catch (e) {
    // 没有进行中的登录会话（如直接访问本页）时展示错误
    error.value = describeError(e)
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
