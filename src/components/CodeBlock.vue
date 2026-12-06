<script setup>
/**
 * 命令展示框（语法高亮 + 一键复制）
 *
 * 与应用商店（Flatpak-Apps）详情页的 CodeInput 同款实现：<pre> 渲染分词后的
 * 高亮文本，替代旧版只读 input——只读输入框无法着色，长命令也无法换行/滚动。
 * 分词规则面向站内实际用到的命令（flatpak install/remote-add、curl … | sudo sh）。
 */
import { computed, ref } from 'vue';

const props = defineProps({
  /** 要展示与复制的命令（可含换行的多行脚本） */
  code: { type: String, required: true },
});

const codeEl = ref(null);
const copied = ref(false);
let timer = null;

/**
 * 命令分词：空白 | 引号字符串 | 运算符 | 长短参数 | 其他
 *
 * - 行首以及管道/逻辑运算符之后的第一个词 → 命令名
 * - 命令名之后、跳过参数后的第一个词 → 子命令（install / run / sh）
 * - 反向域名形式的词 → Flatpak 应用 ID / 仓库名
 */
function highlight(command) {
  const re = /(\s+)|("[^"]*"|'[^']*')|(\|\||&&|[|;<>])|(-{1,2}[A-Za-z0-9][\w-]*)|(\S+)/g;
  const tokens = [];
  let expectCommand = true; // 行首 / 运算符之后
  let expectSub = false; // 命令名之后（参数不影响）
  let match;

  while ((match = re.exec(command)) !== null) {
    if (match[1]) {
      tokens.push({ type: 'space', text: match[1] });
      continue;
    }
    if (match[3]) {
      tokens.push({ type: 'operator', text: match[3] });
      expectCommand = true;
      expectSub = false;
      continue;
    }
    if (match[2]) {
      tokens.push({ type: 'string', text: match[2] });
      expectSub = false;
      continue;
    }
    if (match[4]) {
      // 参数不影响子命令判定，例如 `flatpak -v install`
      tokens.push({ type: 'flag', text: match[4] });
      continue;
    }

    const text = match[5];
    if (/^https?:\/\//.test(text)) {
      tokens.push({ type: 'url', text });
      expectSub = false;
    } else if (expectCommand) {
      tokens.push({ type: 'command', text });
      expectCommand = false;
      expectSub = true;
    } else if (expectSub) {
      tokens.push({ type: 'subcommand', text });
      expectSub = false;
    } else if (/^([a-z0-9_-]+\.)+[A-Za-z0-9_-]+$/.test(text)) {
      // 反向域名形式：Flatpak 应用 ID
      tokens.push({ type: 'appid', text });
    } else {
      tokens.push({ type: 'plain', text });
    }
  }

  return tokens;
}

const tokens = computed(() => highlight(props.code || ''));

/** 点击代码块全选，方便直接 Ctrl+C */
function selectAll() {
  const el = codeEl.value;
  const selection = window.getSelection();
  if (!el || !selection) return;
  const range = document.createRange();
  range.selectNodeContents(el);
  selection.removeAllRanges();
  selection.addRange(range);
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code);
  } catch {
    // 剪贴板不可用（非安全上下文等）时退化为选中，让用户手动复制
    selectAll();
    return;
  }

  copied.value = true;
  clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = false;
  }, 2000);
}
</script>

<template>
  <div class="input-group code-input-group">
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
      class="btn btn-outline-secondary copy-btn"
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
.code-input-group {
  margin-bottom: 1rem;
  max-width: 100%;
}

.code-input {
  /* flex 把单行命令在拉伸后的高度里上下居中；
     input-group 子项按 flex:1 1 auto + width:1% 参与布局，
     命令框占满剩余宽度、复制按钮固定在右侧（写死 100% 会把按钮挤到下一行） */
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  width: 1%;
  min-width: 0;
  min-height: 2.75rem;
  margin: 0;
  padding: 0.375rem 0.75rem;
  font-family: var(--bs-font-monospace);
  font-size: 0.875rem;
  line-height: 1.5;
  background-color: var(--fp-surface);
  border: 1px solid var(--fp-border);
  border-radius: var(--bs-border-radius);
  color: var(--fp-ink);
  overflow-x: auto;
  cursor: text;
  /* 与原生输入框/选择框一致的聚焦过渡（Bootstrap form-control 同款时序） */
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

/* 输入框式聚焦描边：<pre> 非原生输入控件，鼠标点击不触发 :focus-visible，须用 :focus */
.code-input:focus {
  outline: none;
  border-color: rgb(var(--fp-accent-rgb));
  box-shadow: 0 0 0 0.2rem rgba(var(--fp-accent-rgb), 0.2);
}

.code-text {
  /* 保持自然宽度，超出由外层横向滚动；pre 保留多行命令的换行 */
  flex: 0 0 auto;
  font: inherit;
  color: inherit;
  white-space: pre;
}

/* 语法高亮配色：明暗各一套（One Light / One Dark），
   与应用商店 CodeInput 保持同色，保证两站观感统一 */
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

/* Flatpak 应用 ID：站内命令里最关键的一段 */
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
