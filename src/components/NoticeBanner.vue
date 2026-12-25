<template>
  <div v-if="siteNoticeActive && !dismissed" class="alert theme-warning rounded-0 mb-0 site-notice" role="status">
    <div class="fp-shell d-flex align-items-center gap-3">
      <i class="bi bi-exclamation-triangle-fill flex-shrink-0 small site-notice-icon" aria-hidden="true"></i>
      <span class="small flex-grow-1">{{ siteNotice.text }}</span>
      <button type="button" class="btn-close flex-shrink-0" aria-label="关闭公告" @click="dismissed = true"></button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { siteNotice, siteNoticeActive } from '@/config/notice.js'

// 关闭仅在本次会话内有效：刷新后重新提示
const dismissed = ref(false)
</script>

<style scoped>
.site-notice {
  flex-shrink: 0;
  padding: 0.6rem 0;
}

.site-notice-icon {
  align-self: flex-start;
}
</style>
