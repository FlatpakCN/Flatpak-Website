<template>
  <Teleport to="body">
    <!-- Bootstrap 模态框（Vue 手动控制显隐，无需依赖 bootstrap.js 的 Modal 实例） -->
    <div
      v-if="alert.open"
      class="modal fade show"
      tabindex="-1"
      style="display: block;"
      @click.self="close"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ alert.title }}</h5>
            <button type="button" class="btn-close" aria-label="关闭" @click="close"></button>
          </div>
          <div class="modal-body">{{ alert.message }}</div>
          <div class="modal-footer">
            <button type="button" class="btn" :class="`btn-${alert.variant}`" @click="close">
              {{ alert.confirmText }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="alert.open" class="modal-backdrop fade show"></div>
  </Teleport>
</template>

<script setup>
import { watch, onBeforeUnmount } from 'vue';
import { alertState as alert, closeAlert } from '../services/alertModal.js';

// Esc 键关闭
function onKeydown(e) {
  if (e.key === 'Escape') close();
}

watch(
  () => alert.value.open,
  (open) => {
    if (open) document.addEventListener('keydown', onKeydown);
    else document.removeEventListener('keydown', onKeydown);
  }
);

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));

function close() {
  closeAlert();
}
</script>
