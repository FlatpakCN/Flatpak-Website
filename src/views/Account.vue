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

            <!-- 头像 -->
            <div class="d-flex align-items-center gap-3 mb-1">
              <button
                type="button"
                class="avatar-edit-btn"
                :disabled="avatarBusy"
                aria-label="更换头像"
                @click="pickAvatar"
              >
                <img v-if="authState.user.avatar" :src="authState.user.avatar" alt="" class="account-avatar">
                <span v-else class="account-avatar account-avatar-placeholder"><i class="bi bi-person-fill"></i></span>
                <span v-if="avatarBusy" class="avatar-overlay"><span class="spinner-border spinner-border-sm"></span></span>
                <span v-else class="avatar-overlay avatar-cam" aria-hidden="true"><i class="bi bi-camera-fill"></i></span>
              </button>
              <input
                ref="avatarInput"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                class="d-none"
                @change="onAvatarChange"
              >
              <div>
                <div class="fw-medium">{{ authState.user.name || authState.user.username }}</div>
                <button
                  type="button"
                  class="btn btn-link btn-sm p-0 text-decoration-none"
                  :disabled="avatarBusy"
                  @click="pickAvatar"
                >更换头像</button>
              </div>
            </div>
            <div class="form-text mb-3">支持 PNG / JPG / WebP / GIF，不超过 2MB。</div>

            <div v-if="statusMsg" class="small text-success mb-3" role="status">{{ statusMsg }}</div>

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
              <label class="form-label" for="nickname-input">昵称</label>
              <div class="d-flex gap-2">
                <input
                  id="nickname-input"
                  v-model="nameInput"
                  class="form-control"
                  maxlength="40"
                  placeholder="输入昵称"
                  @keyup.enter="saveNickname"
                >
                <button
                  type="button"
                  class="btn btn-outline-primary flex-shrink-0"
                  :disabled="nameBusy || !nameDirty"
                  @click="saveNickname"
                >
                  <span v-if="nameBusy" class="spinner-border spinner-border-sm me-1"></span>保存
                </button>
              </div>
              <div class="form-text">昵称与头像保存到 Jumbotron 账号，其他站点会自动同步。</div>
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
            <i class="bi bi-box-arrow-in-right me-1"></i>登录 / 注册
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch } from 'vue';
import {
  authState,
  signIn,
  updateAccountProfile,
  uploadAvatarData,
} from '../services/logto.js';
import { showAlert } from '../services/alertModal.js';

const ACCOUNT_CENTER = 'https://auth.jumbotron.cn';
const MAX_AVATAR_MB = 2;
const AVATAR_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];

/**
 * 前往 Jumbotron 账户中心的特定流程页
 * 携带 redirect 参数：操作成功后自动返回本页（整页加载会重新拉取登录态）
 */
export default {
  name: 'Account',
  setup() {
    // ===== 站内编辑昵称/头像（写回 Jumbotron 账号资料） =====
    const nameInput = ref('');
    const nameBusy = ref(false);
    const avatarBusy = ref(false);
    const avatarInput = ref(null);
    const statusMsg = ref('');
    let statusTimer = null;

    const nameDirty = computed(
      () => (nameInput.value || '').trim() !== (authState.value.user?.name || '')
    );

    // 用户资料变化（含重新登录）时同步输入框
    watch(
      () => authState.value.user?.name,
      (val) => { nameInput.value = val || ''; },
      { immediate: true }
    );

    function setStatus(msg) {
      statusMsg.value = msg;
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => { statusMsg.value = ''; }, 3000);
    }

    // 把接口返回的资料写回全局登录态（导航栏/评论区立即生效）
    function applyProfile(profile) {
      if (!profile) return;
      const user = authState.value.user;
      if (!user) return;
      if (profile.displayName != null) user.name = profile.displayName;
      if (profile.avatar != null) {
        user.avatar = profile.avatar;
        user.picture = profile.avatar;
      }
    }

    function pickAvatar() {
      avatarInput.value?.click();
    }

    function onAvatarChange(e) {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      if (!AVATAR_TYPES.includes(file.type)) {
        showAlert('仅支持 PNG / JPG / WebP / GIF 图片', { title: '图片格式不支持', variant: 'warning' });
        return;
      }
      if (file.size > MAX_AVATAR_MB * 1024 * 1024) {
        showAlert(`图片不能超过 ${MAX_AVATAR_MB}MB`, { title: '图片过大', variant: 'warning' });
        return;
      }
      const reader = new FileReader();
      reader.onload = async () => {
        avatarBusy.value = true;
        try {
          // 先把图片转存到 COS，再写入 Jumbotron 账号资料
          const url = await uploadAvatarData(String(reader.result));
          applyProfile(await updateAccountProfile({ avatar: url }));
          setStatus('头像已更新');
        } catch (err) {
          showAlert(err?.message || '头像上传失败，请稍后再试', { title: '更换头像失败', variant: 'danger' });
        } finally {
          avatarBusy.value = false;
        }
      };
      reader.onerror = () => showAlert('读取图片失败，请重试', { title: '更换头像失败', variant: 'danger' });
      reader.readAsDataURL(file);
    }

    async function saveNickname() {
      const displayName = nameInput.value.trim();
      if (nameBusy.value || displayName === (authState.value.user?.name || '')) return;
      nameBusy.value = true;
      try {
        applyProfile(await updateAccountProfile({ displayName }));
        setStatus('昵称已保存');
      } catch (err) {
        showAlert(err?.message || '保存失败，请稍后再试', { title: '保存失败', variant: 'danger' });
      } finally {
        nameBusy.value = false;
      }
    }

    function openAccountCenter(path) {
      const back = window.location.origin + window.location.pathname;
      window.open(`${ACCOUNT_CENTER}${path}?redirect=${encodeURIComponent(back)}`, '_blank', 'noopener');
    }

    function handleSignIn() {
      signIn().catch((err) => {
        showAlert(err?.message || '登录暂不可用，请稍后再试', { title: '登录失败', variant: 'danger' });
      });
    }

    return {
      authState,
      nameInput, nameDirty, nameBusy, saveNickname,
      avatarBusy, avatarInput, pickAvatar, onAvatarChange,
      statusMsg,
      openAccountCenter, handleSignIn,
    };
  }
}
</script>

<style scoped>
.account-page {
  padding: 6rem 0 3rem;
}
/* 卡片边框与阴影走全局统一样式（.card 无边框 + 阴影） */

/* 头像编辑按钮（圆头像 + 相机角标） */
.avatar-edit-btn {
  position: relative;
  padding: 0;
  border: 0;
  background: none;
  border-radius: 50%;
  line-height: 0;
}
.avatar-edit-btn:disabled {
  cursor: default;
}
.account-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
}
.account-avatar-placeholder {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bs-tertiary-bg, #e9ecef);
  color: var(--bs-secondary-color, #6c757d);
  font-size: 2rem;
}
/* 悬停提示层：相机角标 / 上传中转圈 */
.avatar-overlay {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--bs-primary);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  box-shadow: 0 0 0 2px var(--bs-body-bg, #fff);
}
.avatar-edit-btn:hover:not(:disabled) .avatar-cam {
  background: var(--bs-primary-border-subtle, #9ec5fe);
  color: var(--bs-primary-text-emphasis, #084298);
}
</style>
