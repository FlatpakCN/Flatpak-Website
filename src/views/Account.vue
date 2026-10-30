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

        <!-- 我的收藏 -->
        <div class="card mt-4">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
              <h2 class="h5 card-title mb-0">我的收藏</h2>
              <!-- 应用 / 应用集 切换 -->
              <div class="btn-group btn-group-sm" role="group" aria-label="收藏类型切换">
                <button type="button" class="btn" :class="favTab === 'app' ? 'btn-primary' : 'btn-outline-secondary'" @click="switchFavTab('app')">应用</button>
                <button type="button" class="btn" :class="favTab === 'collection' ? 'btn-primary' : 'btn-outline-secondary'" @click="switchFavTab('collection')">应用集</button>
              </div>
            </div>

            <div v-if="favLoading" class="text-center py-4 text-muted">
              <div class="spinner-border spinner-border-sm text-primary me-2"></div>加载收藏中...
            </div>
            <div v-else-if="favError" class="text-center py-4">
              <p class="text-muted mb-2">{{ favError }}</p>
              <button type="button" class="btn btn-sm btn-outline-primary" @click="loadFavorites">重试</button>
            </div>

            <!-- 收藏的应用 -->
            <template v-else-if="favTab === 'app'">
              <div v-if="!favApps.length" class="fav-empty text-muted">
                还没有收藏应用，去 <a href="https://apps.flatpak.cn" target="_blank" rel="noopener">应用商店</a> 逛逛吧
              </div>
              <div v-else class="d-flex flex-column gap-2">
                <div v-for="app in favApps" :key="app.app_id" class="fav-item">
                  <a :href="`${APPS_STORE}/app/${app.app_id}`" target="_blank" rel="noopener" class="fav-item-main text-decoration-none">
                    <span class="fav-icon">
                      <img v-if="app.icon" :src="resolveIcon(app.icon)" :alt="app.name">
                      <span v-else class="fav-letter">{{ app.name.charAt(0) }}</span>
                    </span>
                    <span class="flex-grow-1 min-w-0">
                      <span class="d-block fw-medium text-truncate">{{ app.name }}</span>
                      <span class="d-block text-muted small text-truncate">{{ app.summary || app.developer_name || app.app_id }}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-secondary flex-shrink-0"
                    :disabled="favRemoving === app.app_id"
                    @click="unfavoriteApp(app)"
                  >
                    <span v-if="favRemoving === app.app_id" class="spinner-border spinner-border-sm"></span>
                    <template v-else><i class="bi bi-star-fill me-1"></i>取消收藏</template>
                  </button>
                </div>
              </div>
            </template>

            <!-- 收藏的应用集 -->
            <template v-else>
              <div v-if="!favCollections.length" class="fav-empty text-muted">
                还没有收藏应用集，去 <a href="https://apps.flatpak.cn/collections" target="_blank" rel="noopener">应用集专区</a> 发现更多
              </div>
              <div v-else class="d-flex flex-column gap-2">
                <div v-for="col in favCollections" :key="col.id" class="fav-item">
                  <a :href="`${APPS_STORE}/collections/${col.id}`" target="_blank" rel="noopener" class="fav-item-main text-decoration-none">
                    <span class="fav-icon fav-icon-row">
                      <template v-if="col.icons && col.icons.length">
                        <img v-for="(ic, i) in col.icons.slice(0, 4)" :key="i" :src="resolveIcon(ic)" alt="">
                      </template>
                      <span v-else class="fav-letter">{{ col.name.charAt(0) }}</span>
                    </span>
                    <span class="flex-grow-1 min-w-0">
                      <span class="d-block fw-medium text-truncate">{{ col.name }}</span>
                      <span class="d-block text-muted small text-truncate">{{ col.appCount }} 个应用 · by {{ col.owner?.displayName || col.owner?.username || '匿名' }}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-secondary flex-shrink-0"
                    :disabled="favRemoving === col.id"
                    @click="unfavoriteCollection(col)"
                  >
                    <span v-if="favRemoving === col.id" class="spinner-border spinner-border-sm"></span>
                    <template v-else><i class="bi bi-star-fill me-1"></i>取消收藏</template>
                  </button>
                </div>
              </div>
            </template>
          </div>
        </div>

        <!-- 我的评论 -->
        <div class="card mt-4">
          <div class="card-body">
            <h2 class="h5 card-title mb-3">我的评论 <span v-if="commentsTotal" class="text-muted small fs-6">({{ commentsTotal }})</span></h2>

            <div v-if="commentsLoading" class="text-center py-4 text-muted">
              <div class="spinner-border spinner-border-sm text-primary me-2"></div>加载评论中...
            </div>
            <div v-else-if="commentsError" class="text-center py-4">
              <p class="text-muted mb-2">{{ commentsError }}</p>
              <button type="button" class="btn btn-sm btn-outline-primary" @click="loadComments">重试</button>
            </div>
            <div v-else-if="!myComments.length" class="fav-empty text-muted">
              还没有发表过评论，可以在 <router-link to="/docs">文档</router-link> 或 <router-link to="/distro">发行版配置</router-link> 页留下你的想法
            </div>
            <template v-else>
              <div class="d-flex flex-column gap-3">
                <div v-for="c in myComments" :key="c.id" class="my-comment">
                  <div class="d-flex align-items-center flex-wrap gap-2 mb-1">
                    <span class="badge rounded-pill text-bg-light border">{{ targetLabel(c) }}</span>
                    <a :href="targetHref(c)" :target="isExternalTarget(c) ? '_blank' : '_self'" class="fw-medium text-decoration-none" :rel="isExternalTarget(c) ? 'noopener' : undefined">
                      {{ targetTitle(c) }}
                    </a>
                    <span v-if="c.status === 'hidden'" class="badge rounded-pill text-bg-secondary">已隐藏</span>
                    <span class="text-muted small ms-auto">{{ formatTime(c.createdAt) }}</span>
                  </div>
                  <div v-if="c.parentExcerpt" class="my-comment-parent text-muted small">
                    回复：{{ plainExcerpt(c.parentExcerpt, 60) }}
                  </div>
                  <div class="comment-content markdown-body" v-html="renderMarkdown(c.content)"></div>
                </div>
              </div>
              <div v-if="hasMoreComments" class="text-center mt-3">
                <button type="button" class="btn btn-sm btn-outline-primary" :disabled="commentsLoadingMore" @click="loadMoreComments">
                  <span v-if="commentsLoadingMore" class="spinner-border spinner-border-sm me-1"></span>
                  加载更多
                </button>
              </div>
            </template>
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
import { ref, computed, watch, onBeforeUnmount } from 'vue';
import {
  authState,
  signIn,
  updateAccountProfile,
  uploadAvatarData,
  API_BASE,
} from '../services/logto.js';
import { showAlert } from '../services/alertModal.js';
import {
  fetchFavoriteApps,
  fetchFavoriteCollections,
  removeFavorite,
  fetchMyComments,
} from '../services/userCenter.js';
import { renderMarkdown } from '../utils/markdown.js';
import { distroConfigs } from '@/config/apps.js';
import docsMeta from 'virtual:docs-meta';

const ACCOUNT_CENTER = 'https://auth.jumbotron.cn';
const MAX_AVATAR_MB = 2;
const AVATAR_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
const APPS_STORE = 'https://apps.flatpak.cn';

// 评论目标展示：文档 ID → 标题；发行版 key → 显示名
const docTitleMap = new Map(docsMeta.map((d) => [d.id, d.title]));
const distroNameMap = new Map(distroConfigs.map((d) => [d.name.toLowerCase(), d.name]));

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
    onBeforeUnmount(() => clearTimeout(statusTimer));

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

    // ===== 我的收藏（应用 / 应用集，两个 tab 各自缓存） =====
    const favTab = ref('app');
    const favLoading = ref(false);
    const favError = ref('');
    const favApps = ref([]);
    const favCollections = ref([]);
    const favLoaded = ref({ app: false, collection: false });
    const favRemoving = ref('');

    async function loadFavorites() {
      favLoading.value = true;
      favError.value = '';
      try {
        const fetcher = favTab.value === 'app' ? fetchFavoriteApps : fetchFavoriteCollections;
        const data = await fetcher();
        if (favTab.value === 'app') {
          favApps.value = data.list || [];
        } else {
          favCollections.value = data.list || [];
        }
        favLoaded.value[favTab.value] = true;
      } catch (err) {
        favError.value = err?.message || '加载收藏失败';
      } finally {
        favLoading.value = false;
      }
    }

    function switchFavTab(tab) {
      if (favTab.value === tab) return;
      favTab.value = tab;
      if (!favLoaded.value[tab]) loadFavorites();
    }

    async function unfavorite(type, id) {
      favRemoving.value = id;
      try {
        await removeFavorite(type, id);
        if (type === 'app') {
          favApps.value = favApps.value.filter((a) => a.app_id !== id);
        } else {
          favCollections.value = favCollections.value.filter((c) => c.id !== id);
        }
      } catch (err) {
        showAlert(err?.message || '取消收藏失败，请稍后再试', { title: '操作失败', variant: 'danger' });
      } finally {
        favRemoving.value = '';
      }
    }

    function unfavoriteApp(app) {
      return unfavorite('app', app.app_id);
    }

    function unfavoriteCollection(col) {
      return unfavorite('collection', col.id);
    }

    /** 相对路径图标（/uploads/...）补全为 API 地址 */
    function resolveIcon(icon) {
      if (!icon) return '';
      if (/^(https?:)?\/\//i.test(icon) || icon.startsWith('data:')) return icon;
      return `${API_BASE}/${icon.replace(/^\/+/, '')}`;
    }

    // ===== 我的评论（分页） =====
    const myComments = ref([]);
    const commentsTotal = ref(0);
    const commentsPage = ref(1);
    const commentsLoading = ref(false);
    const commentsLoadingMore = ref(false);
    const commentsError = ref('');

    const hasMoreComments = computed(() => myComments.value.length < commentsTotal.value);

    async function loadComments() {
      commentsLoading.value = true;
      commentsError.value = '';
      try {
        const data = await fetchMyComments(1);
        myComments.value = data.list || [];
        commentsTotal.value = data.total || 0;
        commentsPage.value = 1;
      } catch (err) {
        commentsError.value = err?.message || '加载评论失败';
      } finally {
        commentsLoading.value = false;
      }
    }

    async function loadMoreComments() {
      if (commentsLoadingMore.value || !hasMoreComments.value) return;
      commentsLoadingMore.value = true;
      try {
        const data = await fetchMyComments(commentsPage.value + 1);
        myComments.value.push(...(data.list || []));
        commentsTotal.value = data.total || commentsTotal.value;
        commentsPage.value += 1;
      } catch (err) {
        showAlert(err?.message || '加载更多失败，请稍后再试', { title: '加载失败', variant: 'danger' });
      } finally {
        commentsLoadingMore.value = false;
      }
    }

    function targetLabel(c) {
      switch (c.targetType) {
        case 'docs': return '文档';
        case 'distro': return '发行版配置';
        case 'app': return '应用';
        case 'collection': return '应用集';
        default: return c.targetType;
      }
    }

    function targetTitle(c) {
      if (c.targetType === 'docs') return docTitleMap.get(c.targetKey) || c.targetKey;
      if (c.targetType === 'distro') return distroNameMap.get(c.targetKey) || c.targetKey;
      return c.targetName || c.targetKey;
    }

    function targetHref(c) {
      if (c.targetType === 'docs') return `/docs/${c.targetKey}`;
      if (c.targetType === 'distro') return `/distro/${c.targetKey}`;
      if (c.targetType === 'app') return `${APPS_STORE}/app/${c.targetKey}`;
      return `${APPS_STORE}/collections/${c.targetKey}`;
    }

    function isExternalTarget(c) {
      return c.targetType === 'app' || c.targetType === 'collection';
    }

    /** 回复目标的原文摘要（去掉 Markdown 标记，截断展示） */
    function plainExcerpt(text, max = 60) {
      const plain = String(text || '')
        .replace(/[#>*`~\[\]()!]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      return plain.length > max ? plain.slice(0, max) + '…' : plain;
    }

    function formatTime(t) {
      if (!t) return '';
      const d = new Date(t);
      if (Number.isNaN(d.getTime())) return '';
      return d.toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
    }

    // 登录后加载收藏与评论；登出时清空
    watch(
      () => authState.value.authenticated,
      (authed) => {
        if (authed) {
          if (!favLoaded.value[favTab.value]) loadFavorites();
          loadComments();
        } else {
          favApps.value = [];
          favCollections.value = [];
          favLoaded.value = { app: false, collection: false };
          favTab.value = 'app';
          myComments.value = [];
          commentsTotal.value = 0;
          commentsPage.value = 1;
        }
      },
      { immediate: true }
    );

    return {
      authState,
      nameInput, nameDirty, nameBusy, saveNickname,
      avatarBusy, avatarInput, pickAvatar, onAvatarChange,
      statusMsg,
      openAccountCenter, handleSignIn,
      APPS_STORE,
      favTab, favLoading, favError, favApps, favCollections, favRemoving,
      switchFavTab, loadFavorites, unfavoriteApp, unfavoriteCollection, resolveIcon,
      myComments, commentsTotal, commentsLoading, commentsLoadingMore, commentsError,
      hasMoreComments, loadComments, loadMoreComments,
      targetLabel, targetTitle, targetHref, isExternalTarget,
      renderMarkdown, plainExcerpt, formatTime,
    };
  }
}
</script>

<style scoped>
.account-page {
  padding: 6rem 0 3rem;
}
/* 卡片边框与阴影走全局统一样式（.card 无边框 + 阴影） */

/* flex 子项允许收缩，配合 text-truncate 生效 */
.min-w-0 {
  min-width: 0;
}

/* ===== 我的收藏 ===== */
.fav-empty {
  padding: 1.5rem 0;
  text-align: center;
  font-size: 0.9rem;
}

.fav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  border: 1px solid #eef1f5;
  border-radius: 0.625rem;
  background: #fbfcfe;
}

.fav-item-main {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  min-width: 0;
  color: inherit;
}

.fav-item-main:hover {
  color: #00449e;
}

.fav-icon {
  width: 44px;
  height: 44px;
  border-radius: 0.6rem;
  background: #f5f7fa;
  border: 1px solid rgba(0, 68, 158, 0.06);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.fav-icon img {
  width: 30px;
  height: 30px;
  object-fit: contain;
}

/* 应用集：最多 4 枚图标横向排布 */
.fav-icon-row img {
  width: 16px;
  height: 16px;
  margin: 0 1px;
}

.fav-letter {
  font-weight: 700;
  color: #00449e;
  font-size: 1.05rem;
}

/* ===== 我的评论 ===== */
.my-comment {
  padding: 0.75rem;
  border: 1px solid #eef1f5;
  border-radius: 0.625rem;
  background: #fbfcfe;
}

.my-comment-parent {
  border-left: 3px solid #dde3ec;
  padding-left: 0.6rem;
  margin-bottom: 0.5rem;
}

/* 评论 Markdown 正文的基础排版 */
.comment-content {
  font-size: 0.92rem;
  color: #212529;
  word-break: break-word;
}

.comment-content :deep(p) {
  margin-bottom: 0.5rem;
}

.comment-content :deep(p:last-child) {
  margin-bottom: 0;
}

.comment-content :deep(code) {
  background-color: #f0f4ff;
  padding: 0.1rem 0.35rem;
  border-radius: 0.25rem;
  font-size: 0.85em;
  color: #00449e;
}

.comment-content :deep(pre) {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  padding: 0.75rem;
  overflow-x: auto;
  margin-bottom: 0.5rem;
}

.comment-content :deep(pre code) {
  background: none;
  padding: 0;
  color: #212529;
}

.comment-content :deep(a) {
  color: #00449e;
  text-decoration: none;
}

.comment-content :deep(a:hover) {
  text-decoration: underline;
}

.comment-content :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 0.375rem;
  margin: 0.25rem 0;
}

.comment-content :deep(blockquote) {
  border-left: 4px solid #00449e;
  padding: 0.25rem 0.75rem;
  margin: 0.5rem 0;
  background-color: #f0f4ff;
  border-radius: 0 0.25rem 0.25rem 0;
  color: #495057;
}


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
