<template>
  <div class="notif-list">
    <template v-if="notifications.length > 0">
      <button
        v-for="n in notifications"
        :key="n.id"
        type="button"
        class="notif-item"
        :class="{ 'is-unread': !n.isRead }"
        @click="openNotification(n)"
      >
        <img v-if="n.actor?.avatar" :src="n.actor.avatar" alt="" class="notif-avatar">
        <i v-else :class="['bi', n.type === 'mention' ? 'bi-at' : 'bi-chat-left-text', 'notif-icon']"></i>
        <div class="notif-body">
          <div class="notif-text">
            <strong>{{ n.actor?.displayName || '有人' }}</strong>{{ n.type === 'mention' ? ' 在评论中提到了你' : ' 回复了你的评论' }}
          </div>
          <div class="notif-excerpt text-truncate">{{ n.excerpt }}</div>
          <div class="notif-meta">
            <span>{{ targetLabel(n.targetType) }}</span>
            <span class="ms-auto">{{ timeAgo(n.createdAt) }}</span>
          </div>
        </div>
        <span v-if="!n.isRead" class="notif-dot" title="未读"></span>
      </button>
    </template>
    <div v-else class="text-center text-muted py-4 small">
      {{ notificationsLoaded ? '暂无通知' : '加载中...' }}
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router';
import { notifications, notificationsLoaded, markNotificationsRead } from '../services/notifications.js';

export default {
  name: 'NotifList',
  emits: ['navigate'],
  setup(props, { emit }) {
    const router = useRouter();

    const NOTIF_TARGET_LABELS = { distro: '发行版配置', docs: '文档', app: '应用' };
    function targetLabel(type) {
      return NOTIF_TARGET_LABELS[type] || '评论';
    }

    /** 通知跳转地址：distro/docs 站内路由；app 跳 Apps 站 */
    function notificationLink(n) {
      if (!n.targetType || !n.targetKey) return null;
      if (n.targetType === 'distro') return `/distro/${encodeURIComponent(n.targetKey)}`;
      if (n.targetType === 'docs') return `/docs/${encodeURIComponent(n.targetKey)}`;
      if (n.targetType === 'app') return `https://apps.flatpak.cn/app/${encodeURIComponent(n.targetKey)}`;
      return null;
    }

    function timeAgo(dateStr) {
      const t = new Date(dateStr).getTime();
      if (!Number.isFinite(t)) return '';
      const diff = Math.floor((Date.now() - t) / 1000);
      if (diff < 60) return '刚刚';
      if (diff < 3600) return `${Math.floor(diff / 60)} 分钟前`;
      if (diff < 86400) return `${Math.floor(diff / 3600)} 小时前`;
      if (diff < 86400 * 30) return `${Math.floor(diff / 86400)} 天前`;
      return new Date(dateStr).toLocaleDateString('zh-CN');
    }

    function openNotification(n) {
      if (!n.isRead) markNotificationsRead({ ids: [n.id] });
      const link = notificationLink(n);
      if (link) {
        if (link.startsWith('http')) {
          window.open(link, '_blank');
        } else {
          router.push(link);
        }
      }
      emit('navigate');
    }

    return {
      notifications,
      notificationsLoaded,
      targetLabel,
      timeAgo,
      openNotification,
    };
  },
};
</script>

<style scoped>
.notif-list {
  max-height: 380px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.notif-item {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  width: 100%;
  padding: 0.65rem 1rem;
  background: none;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  text-align: left;
  font-size: 0.875rem;
  color: var(--bs-body-color);
}
.notif-item:last-child {
  border-bottom: none;
}
.notif-item:hover {
  background: rgba(0, 0, 0, 0.04);
}
.notif-item.is-unread {
  background: rgba(0, 68, 158, 0.05);
}

.notif-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  margin-top: 2px;
}

.notif-icon {
  font-size: 1.25rem;
  color: #6c757d;
  flex-shrink: 0;
  margin-top: 2px;
}

.notif-body {
  flex: 1 1 auto;
  min-width: 0;
}
.notif-text {
  line-height: 1.4;
}
.notif-excerpt {
  color: #6c757d;
  margin-top: 2px;
}
.notif-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #adb5bd;
  font-size: 0.75rem;
  margin-top: 4px;
}

.notif-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #dc3545;
  flex-shrink: 0;
  margin-top: 6px;
}
</style>
