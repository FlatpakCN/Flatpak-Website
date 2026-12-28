<template>
  <dialog
    ref="dialogEl"
    class="dialog alert-dialog"
    aria-labelledby="alert-dialog-title"
    @close="closeAlert"
  >
    <div class="dialog-header">
      <h2 id="alert-dialog-title" class="dialog-title">{{ alert.title }}</h2>
      <button type="button" class="btn-close" aria-label="关闭" data-bs-dismiss="dialog"></button>
    </div>
    <div class="dialog-body">{{ alert.message }}</div>
    <div class="dialog-footer">
      <button type="button" class="btn btn-solid" :class="`theme-${alert.variant}`" data-bs-dismiss="dialog">
        {{ alert.confirmText }}
      </button>
    </div>
  </dialog>
</template>

<script setup>
import { alertState as alert, closeAlert } from '../services/alertModal.js'

const dialogEl = ref(null)

const dialog = useBootstrap('Dialog', dialogEl)
watchEffect(() => {
  if (alert.value.open) dialog.value?.show()
  else dialog.value?.hide()
}, { flush: 'post' })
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
