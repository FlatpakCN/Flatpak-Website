<template>
  <div class="account-page">
    <div class="container">
      <h1 class="h3 mb-1">账号设置</h1>
      <p class="text-muted">管理你的 Jumbotron 账号信息。</p>

      <div v-if="!authState.ready" class="text-muted py-5 text-center">检测登录中...</div>

      <template v-else-if="authState.authenticated && authState.user">
        <!-- 基本信息 -->
        <div class="card mb-4">
          <div class="card-body">
            <h2 class="h5 card-title mb-3">基本信息</h2>
            <div class="mb-3">
              <label class="form-label">用户名</label>
              <input class="form-control" :value="authState.user.username" disabled>
            </div>
            <div class="mb-3">
              <label class="form-label">邮箱</label>
              <div class="d-flex gap-2">
                <input class="form-control" :value="authState.user.email || '未绑定'" disabled>
                <button type="button" class="btn btn-outline-secondary flex-shrink-0" @click="openAccountCenter('/account/email')">
                  <i class="bi bi-pencil me-1"></i>修改邮箱
                </button>
              </div>
              <div class="form-text">邮箱由 Jumbotron 账号托管，如需修改请前往账户中心。</div>
            </div>
            <div class="mb-1">
              <label class="form-label">昵称</label>
              <div class="d-flex gap-2">
                <input class="form-control" :value="authState.user.name || '未设置'" disabled>
                <button type="button" class="btn btn-outline-secondary flex-shrink-0" @click="openAccountCenter('/account/profile')">
                  <i class="bi bi-pencil me-1"></i>修改昵称
                </button>
              </div>
              <div class="form-text">昵称与头像跟随 Jumbotron 账号资料，修改后重新登录本站即可同步。</div>
            </div>
          </div>
        </div>

        <!-- 账号安全 -->
        <div class="card">
          <div class="card-body">
            <h2 class="h5 card-title mb-3">账号安全</h2>
            <p class="text-muted mb-3">
              密码、MFA、关联账号等安全设置由 Jumbotron 账号统一托管。
            </p>
            <div class="d-flex flex-wrap gap-2">
              <button type="button" class="btn btn-outline-primary" @click="openAccountCenter('/account/password')">
                <i class="bi bi-shield-lock me-1"></i>修改密码
              </button>
              <button type="button" class="btn btn-outline-secondary" @click="openAccountCenter('/account/security')">
                <i class="bi bi-shield me-1"></i>管理安全设置（MFA / 关联账号）
              </button>
            </div>
          </div>
        </div>
      </template>

      <!-- 未登录 -->
      <div v-else class="card">
        <div class="card-body text-center py-5">
          <p class="mb-3">登录后即可管理你的账号信息。</p>
          <button type="button" class="btn btn-primary" @click="handleSignIn">
            <i class="bi bi-box-arrow-in-right me-1"></i>登录
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { authState, signIn } from '../services/logto.js';

const ACCOUNT_CENTER = 'https://auth.jumbotron.cn';

/**
 * 前往 Jumbotron 账户中心的特定流程页
 * 携带 redirect 参数：操作成功后自动返回本页（整页加载会重新拉取登录态）
 */
export default {
  name: 'Account',
  setup() {
    function openAccountCenter(path) {
      const back = window.location.origin + window.location.pathname;
      window.open(`${ACCOUNT_CENTER}${path}?redirect=${encodeURIComponent(back)}`, '_blank', 'noopener');
    }

    function handleSignIn() {
      signIn().catch((err) => {
        window.alert(err?.message || '登录暂不可用，请稍后再试');
      });
    }

    return { openAccountCenter, handleSignIn, authState };
  }
}
</script>

<style scoped>
.account-page {
  padding: 6rem 0 3rem;
}
/* 卡片边框与阴影走全局统一样式（.card 无边框 + 阴影） */
</style>
