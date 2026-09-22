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
              <input class="form-control" :value="authState.user.email || '未绑定'" disabled>
              <div class="form-text">邮箱由 Jumbotron 账号托管，如需修改请前往账户中心。</div>
            </div>
            <div class="mb-3">
              <label class="form-label">昵称</label>
              <input class="form-control" :value="authState.user.name || '未设置'" disabled>
              <div class="form-text">昵称与邮箱均由 Jumbotron 账号托管，如需修改请前往账户中心。</div>
            </div>
          </div>
        </div>

        <!-- 账户中心 -->
        <div class="card">
          <div class="card-body">
            <h2 class="h5 card-title mb-3">账号安全</h2>
            <p class="text-muted mb-3">
              昵称与密码均由 Jumbotron 账号统一托管。前往账户中心可修改昵称、密码、绑定第三方登录等，修改后重新登录即可生效。
            </p>
            <button type="button" class="btn btn-outline-primary" @click="openAccountCenter">
              <i class="bi bi-shield-lock me-1"></i>前往账户中心
            </button>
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

export default {
  name: 'Account',
  setup() {
    function openAccountCenter() {
      window.open('https://auth.jumbotron.cn/account', '_blank', 'noopener');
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
.account-page .card {
  border: none;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}
</style>
