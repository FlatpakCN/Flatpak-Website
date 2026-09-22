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
              <label class="form-label" for="nickname">昵称</label>
              <div class="d-flex gap-2">
                <input
                  id="nickname"
                  v-model="nickname"
                  class="form-control"
                  maxlength="50"
                  placeholder="填写昵称（留空则显示用户名）"
                  :disabled="saving"
                  @keyup.enter="saveNickname"
                >
                <button type="button" class="btn btn-primary flex-shrink-0" :disabled="saving" @click="saveNickname">
                  <span v-if="saving" class="spinner-border spinner-border-sm me-1"></span>保存
                </button>
              </div>
              <div class="form-text">昵称会显示在导航栏与评论区，最多 50 个字符。</div>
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
import { ref, watch } from 'vue';
import { authState, signIn, API_BASE } from '../services/logto.js';

const ACCOUNT_CENTER = 'https://auth.jumbotron.cn';

/**
 * 前往 Jumbotron 账户中心的特定流程页
 * 携带 redirect 参数：操作成功后自动返回本页（整页加载会重新拉取登录态）
 */
export default {
  name: 'Account',
  setup() {
    const nickname = ref('');
    const saving = ref(false);

    // 登录态就绪后同步当前昵称到输入框
    watch(
      () => (authState.value.ready ? authState.value.user : null),
      (user) => {
        if (user) nickname.value = user.name || '';
      },
      { immediate: true }
    );

    /** 站内修改昵称（后端更新后立即同步本地登录态） */
    async function saveNickname() {
      if (saving.value) return;
      saving.value = true;
      try {
        const res = await fetch(`${API_BASE}/api/v2/auth/profile`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ displayName: nickname.value }),
        });
        const json = await res.json();
        if (!res.ok || json?.code !== 0) {
          throw new Error(json?.message || '保存失败');
        }
        // 立即更新本地登录态（导航栏昵称随之刷新）
        if (authState.value.user) {
          authState.value.user.name = json.data.displayName || null;
        }
        window.alert(json.message || '昵称已更新');
      } catch (err) {
        window.alert(err?.message || '保存失败，请稍后再试');
      } finally {
        saving.value = false;
      }
    }

    function openAccountCenter(path) {
      const back = window.location.origin + window.location.pathname;
      window.open(`${ACCOUNT_CENTER}${path}?redirect=${encodeURIComponent(back)}`, '_blank', 'noopener');
    }

    function handleSignIn() {
      signIn().catch((err) => {
        window.alert(err?.message || '登录暂不可用，请稍后再试');
      });
    }

    return { nickname, saving, saveNickname, openAccountCenter, handleSignIn, authState };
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
