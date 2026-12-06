<template>
  <!-- 站点公告横幅（后端维护告知等）：公告未生效或已关闭时不渲染 -->
  <div
    v-if="siteNoticeActive && !dismissed"
    class="alert alert-warning rounded-0 mb-0 site-notice"
    role="status"
  >
    <div class="container d-flex align-items-center gap-2">
      <i class="bi bi-exclamation-triangle-fill flex-shrink-0 small site-notice-icon" aria-hidden="true"></i>
      <span class="small flex-grow-1">{{ siteNotice.text }}</span>
      <button type="button" class="btn-close flex-shrink-0" aria-label="关闭公告" @click="dismissed = true"></button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { siteNotice, siteNoticeActive } from '@/config/notice.js';

// 关闭仅在本次会话内有效：刷新后重新提示
const dismissed = ref(false);
</script>

<style scoped>
/* #app-wrapper 为纵向 flex：横幅作为不伸缩的子项固定在导航栏下方，滚动只发生在 .site-content 内 */
.site-notice {
  flex-shrink: 0;
  padding: 0.6rem 0;
}

/* 图标对齐首行文字：文案在窄屏折行时不会悬在多行文字的垂直中间
   （图标带 .small，行框高度与首行一致，无需额外补偿） */
.site-notice-icon {
  align-self: flex-start;
}
</style>
