<template>
  <dialog
    ref="dialogEl"
    class="dialog alert-dialog"
    aria-labelledby="alert-dialog-title"
    @cancel.prevent="close"
    @click="onBackdropClick"
  >
    <div class="dialog-header">
      <h2 id="alert-dialog-title" class="dialog-title">{{ alert.title }}</h2>
      <button type="button" class="btn-close" aria-label="关闭" @click="close"></button>
    </div>
    <div class="dialog-body">{{ alert.message }}</div>
    <div class="dialog-footer">
      <button type="button" class="btn btn-solid" :class="`theme-${alert.variant}`" @click="close">
        {{ alert.confirmText }}
      </button>
    </div>
  </dialog>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import { alertState as alert, closeAlert } from '../services/alertModal.js'

const dialogEl = ref(null)

function close() {
  closeAlert()
}

// 点击遮罩（事件目标为 dialog 本身）关闭
function onBackdropClick(e) {
  if (e.target === dialogEl.value) close()
}

watch(
  () => alert.value.open,
  async (open) => {
    await nextTick()
    const el = dialogEl.value
    if (!el) return
    if (open && !el.open) el.showModal()
    else if (!open && el.open) el.close()
  }
)

onMounted(async () => {
  if (!alert.value.open) return
  await nextTick()
  if (dialogEl.value && !dialogEl.value.open) dialogEl.value.showModal()
})
</script>

<style scoped>
.alert-dialog {
  --bs-dialog-width: 28rem;
}

.alert-dialog .dialog-body {
  color: var(--fp-muted);
  white-space: pre-wrap;
}
</style>
