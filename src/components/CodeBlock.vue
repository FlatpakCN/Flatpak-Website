<template>
  <div class="input-group code-input-group">
    <input
      type="text"
      class="form-control code-input"
      :value="code"
      readonly
      aria-label="命令代码（只读，点击全选）"
      @click="$event.target.select()"
    />
    <button
      class="btn btn-outline-secondary copy-btn"
      @click="copyCode"
      title="复制"
    >
      <i :class="copied ? 'bi bi-check-lg' : 'bi bi-clipboard'"></i>
      <span class="copy-text">{{ copied ? '已复制' : '复制' }}</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'CodeBlock',
  props: {
    code: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      copied: false
    }
  },
  beforeUnmount() {
    clearTimeout(this._copiedTimer)
  },
  methods: {
    copyCode() {
      navigator.clipboard.writeText(this.code).then(() => {
        this.markCopied()
      }).catch(() => {
        // fallback for older browsers
        const textarea = document.createElement('textarea')
        textarea.value = this.code
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        this.markCopied()
      })
    },
    markCopied() {
      this.copied = true
      clearTimeout(this._copiedTimer)
      this._copiedTimer = setTimeout(() => {
        this.copied = false
      }, 2000)
    }
  }
}
</script>

<style scoped>
.code-input-group {
  margin-bottom: 1rem;
  max-width: 100%;
}

.code-input {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 0.875rem;
  background-color: rgba(0, 68, 158, 0.1) !important;
  border: 1px solid #dee2e6;
  cursor: text;
  color: #212529;
  white-space: nowrap;
  overflow-x: auto;
}

.code-input:focus {
  outline: none;
  box-shadow: 0 0 0 0.2rem rgba(0, 68, 158, 0.15);
  border-color: #00449e;
}

.copy-btn {
  border-color: #dee2e6;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.copy-btn:hover {
  background-color: #00449e;
  color: #fff;
  border-color: #00449e;
}

.copy-text {
  font-size: 0.8rem;
}
</style>
