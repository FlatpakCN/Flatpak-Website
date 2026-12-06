<template>
  <div class="input-group code-input-group">
    <component
      :is="commandLines > 1 ? 'textarea' : 'input'"
      :type="commandLines === 1 ? 'text' : undefined"
      :rows="commandLines > 1 ? Math.min(commandLines, 5) : undefined"
      class="form-control code-input"
      :value="code"
      readonly
      aria-label="命令代码（只读，点击全选）"
      @click="$event.target.select()"
    />
    <button
      type="button"
      class="btn btn-outline-secondary copy-btn"
      @click="copyCode"
      title="复制"
    >
      <i :class="copied ? 'bi bi-check-lg' : 'bi bi-clipboard'" aria-hidden="true"></i>
      <span class="copy-text" aria-live="polite">{{ copied ? '已复制' : '复制' }}</span>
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
  computed: {
    commandLines() {
      return this.code.split('\n').length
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
  min-width: 0;
  min-height: 2.75rem;
  font-family: var(--bs-font-monospace);
  font-size: 0.875rem;
  background-color: var(--fp-surface);
  border-color: var(--fp-border);
  color: var(--fp-ink);
}

textarea.code-input {
  white-space: pre;
}

.copy-btn {
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.copy-btn:focus-visible {
  outline: 2px solid var(--fp-accent);
  outline-offset: -2px;
}

.copy-text {
  font-size: 0.8rem;
}
</style>
