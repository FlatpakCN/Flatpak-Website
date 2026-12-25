import { ref } from 'vue'

/** 全局提示对话框状态（由 AlertDialog.vue 渲染） */
export const alertState = ref({
  open: false,
  title: '提示',
  message: '',
  variant: 'primary',
  confirmText: '确定'
})

/**
 * 打开全局提示对话框（替代 window.alert）
 * @param {string} message 提示内容
 * @param {{title?: string, variant?: 'primary'|'danger'|'warning'|'success', confirmText?: string}} [options]
 */
export function showAlert(message, options = {}) {
  alertState.value = {
    open: true,
    title: options.title || '提示',
    message: String(message ?? ''),
    variant: options.variant || 'primary',
    confirmText: options.confirmText || '确定'
  }
}

/** 关闭提示对话框 */
export function closeAlert() {
  alertState.value = { ...alertState.value, open: false }
}
