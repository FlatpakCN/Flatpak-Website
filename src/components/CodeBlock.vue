<script setup>
/**
 * 命令展示框（语法高亮 + 一键复制）
 * 面向站内命令：flatpak install/remote-add、curl … | sudo sh 等。
 */
import { computed, ref } from 'vue'

const props = defineProps({
  /** 要展示与复制的命令（可含换行的多行脚本） */
  code: { type: String, required: true }
})

const codeEl = ref(null)
const copied = ref(false)
let timer = null

/** 命令分词：空白 | 引号字符串 | 运算符 | 长短参数 | 其他 */
function highlight(command) {
  const re = /(\s+)|("[^"]*"|'[^']*')|(\|\||&&|[|;<>])|(-{1,2}[A-Za-z0-9][\w-]*)|(\S+)/g
  const tokens = []
  let expectCommand = true
  let expectSub = false
  let match

  while ((match = re.exec(command)) !== null) {
    if (match[1]) {
      tokens.push({ type: 'space', text: match[1] })
      continue
    }
    if (match[3]) {
      tokens.push({ type: 'operator', text: match[3] })
      expectCommand = true
      expectSub = false
      continue
    }
    if (match[2]) {
      tokens.push({ type: 'string', text: match[2] })
      expectSub = false
      continue
    }
    if (match[4]) {
      tokens.push({ type: 'flag', text: match[4] })
      continue
    }

    const text = match[5]
    if (/^https?:\/\//.test(text)) {
      tokens.push({ type: 'url', text })
      expectSub = false
    } else if (expectCommand) {
      tokens.push({ type: 'command', text })
      expectCommand = false
      expectSub = true
    } else if (expectSub) {
      tokens.push({ type: 'subcommand', text })
      expectSub = false
    } else if (/^([a-z0-9_-]+\.)+[A-Za-z0-9_-]+$/.test(text)) {
      tokens.push({ type: 'appid', text })
    } else {
      tokens.push({ type: 'plain', text })
    }
  }

  return tokens
}

const tokens = computed(() => highlight(props.code || ''))

/** 点击代码块全选，方便直接 Ctrl+C */
function selectAll() {
  const el = codeEl.value
  const selection = window.getSelection()
  if (!el || !selection) return
  const range = document.createRange()
  range.selectNodeContents(el)
  selection.removeAllRanges()
  selection.addRange(range)
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    selectAll()
    return
  }

  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 2000)
}
</script>

<template>
  <div class="code-box">
    <pre
      ref="codeEl"
      class="code-input"
      aria-label="命令代码（只读，点击全选）"
      tabindex="0"
      @click="selectAll"
    ><code class="code-text"><span
      v-for="(token, i) in tokens"
      :key="i"
      :class="token.type === 'space' ? null : `code-tok code-tok--${token.type}`"
    >{{ token.text }}</span></code></pre>
    <button
      type="button"
      class="btn btn-sm btn-outline theme-secondary copy-btn"
      title="复制"
      :aria-label="copied ? '已复制' : '复制'"
      @click="copyCode"
    >
      <i :class="copied ? 'bi bi-check-lg' : 'bi bi-clipboard'" aria-hidden="true"></i>
      <span class="copy-text">{{ copied ? '已复制' : '复制' }}</span>
    </button>
  </div>
</template>

<style scoped>
.code-box {
  display: flex;
  align-items: stretch;
  max-width: 100%;
  margin-bottom: 1rem;
}

.code-input {
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  width: 1%;
  min-width: 0;
  min-height: 2.75rem;
  margin: 0;
  padding: 0.375rem 0.75rem;
  font-family: var(--bs-font-mono);
  font-size: 0.875rem;
  line-height: 1.5;
  background-color: var(--fp-surface);
  border: 1px solid var(--fp-border);
  border-start-start-radius: var(--bs-radius-4);
  border-end-start-radius: var(--bs-radius-4);
  color: var(--fp-ink);
  overflow-x: auto;
  cursor: text;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.code-input:focus {
  outline: none;
  border-color: rgb(var(--fp-accent-rgb));
  box-shadow: 0 0 0 0.2rem rgba(var(--fp-accent-rgb), 0.2);
}

.code-text {
  flex: 0 0 auto;
  font: inherit;
  color: inherit;
  white-space: pre;
}

.code-input {
  --code-command: #a626a4;
  --code-subcommand: #4078f2;
  --code-appid: #50a14f;
  --code-flag: #c18401;
  --code-url: #0184bc;
  --code-operator: #e45649;
  --code-string: #50a14f;
}

[data-bs-theme='dark'] .code-input {
  --code-command: #c678dd;
  --code-subcommand: #61afef;
  --code-appid: #98c379;
  --code-flag: #e5c07b;
  --code-url: #56b6c2;
  --code-operator: #e06c75;
  --code-string: #98c379;
}

.code-tok--command {
  color: var(--code-command);
  font-weight: 600;
}

.code-tok--subcommand {
  color: var(--code-subcommand);
  font-weight: 600;
}

.code-tok--appid {
  color: var(--code-appid);
  font-weight: 600;
}

.code-tok--flag {
  color: var(--code-flag);
}

.code-tok--string {
  color: var(--code-string);
}

.code-tok--operator {
  color: var(--code-operator);
  font-weight: 600;
}

.code-tok--url {
  color: var(--code-url);
  text-decoration: underline dotted;
}

.copy-btn {
  border-color: var(--fp-border);
  border-start-start-radius: 0;
  border-end-start-radius: 0;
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
