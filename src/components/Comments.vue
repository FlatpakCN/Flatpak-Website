<template>
  <div class="comments">
    <div class="comments-header d-flex align-items-center justify-content-between">
      <h5 class="mb-0">评论 <span v-if="total > 0" class="text-muted comments-count">({{ total }})</span></h5>
      <span v-if="!authState.ready" class="text-muted small">检测登录中...</span>
    </div>

    <!-- 发表框（仅登录用户可见） -->
    <div v-if="authState.ready && authState.authenticated" class="comments-editor">
      <!-- Markdown 快捷工具栏 -->
      <div class="md-toolbar d-flex align-items-center justify-content-between flex-wrap gap-1">
        <div class="d-flex flex-wrap gap-1">
          <button type="button" class="md-tool" title="加粗" @click="applyMd('bold', 'main')"><i class="bi bi-type-bold"></i></button>
          <button type="button" class="md-tool" title="斜体" @click="applyMd('italic', 'main')"><i class="bi bi-type-italic"></i></button>
          <button type="button" class="md-tool" title="删除线" @click="applyMd('strike', 'main')"><i class="bi bi-type-strikethrough"></i></button>
          <span class="md-sep"></span>
          <button type="button" class="md-tool" title="行内代码" @click="applyMd('code', 'main')"><i class="bi bi-code-slash"></i></button>
          <button type="button" class="md-tool" title="代码块" @click="applyMd('codeblock', 'main')"><i class="bi bi-file-earmark-code"></i></button>
          <button type="button" class="md-tool" title="链接" @click="applyMd('link', 'main')"><i class="bi bi-link-45deg"></i></button>
          <button type="button" class="md-tool" title="图片" @click="applyMd('image', 'main')"><i class="bi bi-image"></i></button>
          <span class="md-sep"></span>
          <button type="button" class="md-tool" title="引用" @click="applyMd('quote', 'main')"><i class="bi bi-quote"></i></button>
          <button type="button" class="md-tool" title="列表" @click="applyMd('list', 'main')"><i class="bi bi-list-ul"></i></button>
        </div>
        <button type="button" class="md-preview-toggle" :class="{ active: showPreview }" @click="showPreview = !showPreview">
          <i class="bi" :class="showPreview ? 'bi-pencil' : 'bi-eye'"></i>
          {{ showPreview ? '编辑' : '预览' }}
        </button>
      </div>
      <!-- 预览态 -->
      <div v-if="showPreview" class="comment-content markdown-body md-preview" v-html="previewHtml(draft)"></div>
      <!-- 编辑态 -->
      <textarea
        v-else
        ref="mainInput"
        v-model="draft"
        class="form-control"
        rows="3"
        placeholder="发表你的评论...（支持 Markdown）"
        maxlength="2000"
        :disabled="submitting"
      ></textarea>
      <div class="d-flex align-items-center justify-content-between mt-2">
        <span class="text-muted small">{{ draft.length }} / 2000</span>
        <button type="button" class="btn btn-sm btn-primary" :disabled="submitting || !draft.trim()" @click="submit">
          <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
          发表评论
        </button>
      </div>
    </div>

    <!-- 未登录引导（游客只读） -->
    <div v-else-if="authState.ready" class="comments-login-hint">
      <a href="#" @click.prevent="signIn">登录 Jumbotron 账号</a> 后发表评论
    </div>

    <!-- 评论列表 -->
    <div v-if="loading" class="text-center py-4 text-muted">
      <div class="spinner-border spinner-border-sm text-primary" role="status"></div>
      <span class="ms-2">加载评论中...</span>
    </div>
    <div v-else-if="comments.length === 0" class="comments-empty text-muted">
      暂无评论，快来抢沙发吧
    </div>
    <template v-else>
      <div class="comments-list">
        <div v-for="comment in comments" :key="comment.id" class="comment-item">
          <div class="d-flex align-items-center gap-2 mb-1">
            <img v-if="comment.author.avatar" :src="comment.author.avatar" alt="" class="comment-avatar">
            <span class="comment-author">{{ comment.author.displayName }}</span>
            <span v-if="comment.isPinned" class="badge rounded-pill text-bg-primary">置顶</span>
            <span class="comment-time text-muted">{{ formatTime(comment.createdAt) }}</span>
          </div>
          <div class="comment-content markdown-body" v-html="renderMarkdown(comment.content)"></div>
          <!-- 回复按钮（仅登录用户，弹出模态框） -->
          <div v-if="authState.ready && authState.authenticated" class="mt-1">
            <a href="#" class="comment-reply-link" @click.prevent="startReply(comment)">回复</a>
          </div>

          <!-- 一级回复 -->
          <div v-if="comment.replies.length" class="comment-replies">
            <div v-for="reply in comment.replies" :key="reply.id" class="comment-item reply">
              <div class="d-flex align-items-center gap-2 mb-1">
                <img v-if="reply.author.avatar" :src="reply.author.avatar" alt="" class="comment-avatar">
                <span class="comment-author">{{ reply.author.displayName }}</span>
                <span class="comment-time text-muted">{{ formatTime(reply.createdAt) }}</span>
              </div>
              <div class="comment-content markdown-body" v-html="renderMarkdown(reply.content)"></div>
              <div v-if="authState.ready && authState.authenticated" class="mt-1">
                <a href="#" class="comment-reply-link" @click.prevent="startReply(comment)">回复</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 加载更多 -->
      <div v-if="hasMore" class="text-center mt-3">
        <button type="button" class="btn btn-sm btn-outline-primary" :disabled="loadingMore" @click="loadMore">
          <span v-if="loadingMore" class="spinner-border spinner-border-sm me-1"></span>
          加载更多评论
        </button>
      </div>
    </template>

    <!-- 回复模态框（楼层内回复） -->
    <Teleport to="body">
      <div v-if="replyTarget" class="cm-overlay" @click.self="closeReply">
        <div class="cm-dialog">
          <div class="cm-header d-flex align-items-center justify-content-between">
            <span class="cm-title">回复 <strong>@{{ replyTarget.author.displayName }}</strong></span>
            <button type="button" class="btn-close btn-close-sm" aria-label="关闭" @click="closeReply"></button>
          </div>
          <div class="cm-body">
            <div class="md-toolbar d-flex align-items-center justify-content-between flex-wrap gap-1">
              <div class="d-flex flex-wrap gap-1">
                <button type="button" class="md-tool" title="加粗" @click="applyMd('bold', 'reply')"><i class="bi bi-type-bold"></i></button>
                <button type="button" class="md-tool" title="斜体" @click="applyMd('italic', 'reply')"><i class="bi bi-type-italic"></i></button>
                <button type="button" class="md-tool" title="删除线" @click="applyMd('strike', 'reply')"><i class="bi bi-type-strikethrough"></i></button>
                <span class="md-sep"></span>
                <button type="button" class="md-tool" title="行内代码" @click="applyMd('code', 'reply')"><i class="bi bi-code-slash"></i></button>
                <button type="button" class="md-tool" title="代码块" @click="applyMd('codeblock', 'reply')"><i class="bi bi-file-earmark-code"></i></button>
                <button type="button" class="md-tool" title="链接" @click="applyMd('link', 'reply')"><i class="bi bi-link-45deg"></i></button>
                <button type="button" class="md-tool" title="图片" @click="applyMd('image', 'reply')"><i class="bi bi-image"></i></button>
                <span class="md-sep"></span>
                <button type="button" class="md-tool" title="引用" @click="applyMd('quote', 'reply')"><i class="bi bi-quote"></i></button>
                <button type="button" class="md-tool" title="列表" @click="applyMd('list', 'reply')"><i class="bi bi-list-ul"></i></button>
              </div>
              <button type="button" class="md-preview-toggle" :class="{ active: replyPreview }" @click="replyPreview = !replyPreview">
                <i class="bi" :class="replyPreview ? 'bi-pencil' : 'bi-eye'"></i>
                {{ replyPreview ? '编辑' : '预览' }}
              </button>
            </div>
            <div v-if="replyPreview" class="comment-content markdown-body md-preview" v-html="previewHtml(replyDraft)"></div>
            <textarea
              v-else
              ref="replyInput"
              v-model="replyDraft"
              class="form-control"
              rows="4"
              :placeholder="`回复 @${replyTarget.author.displayName}...（支持 Markdown）`"
              maxlength="2000"
              :disabled="submitting"
            ></textarea>
            <div class="text-end mt-1">
              <span class="text-muted small">{{ replyDraft.length }} / 2000</span>
            </div>
          </div>
          <div class="cm-footer d-flex justify-content-end gap-2">
            <button type="button" class="btn btn-sm btn-outline-secondary" :disabled="submitting" @click="closeReply">取消</button>
            <button type="button" class="btn btn-sm btn-primary" :disabled="submitting || !replyDraft.trim()" @click="submitReply">
              <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
              回复
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { authState, signIn, ensureBackendSession, API_BASE } from '../services/logto.js'
import { renderMarkdown } from '../utils/markdown.js'
import { showAlert } from '../services/alertModal.js'

const props = defineProps({
  /** 评论对象类型：distro / docs / app */
  targetType: { type: String, required: true },
  /** 评论对象标识：发行版名 / 文档 ID / 应用包名 */
  targetKey: { type: String, required: true },
})

const comments = ref([])
const total = ref(0)
const page = ref(1)
const pageSize = 10
const loading = ref(false)
const loadingMore = ref(false)
const submitting = ref(false)

// 主编辑器（仅顶层评论）
const draft = ref('')
const showPreview = ref(false)
const mainInput = ref(null)

// 回复模态框
const replyTarget = ref(null)
const replyDraft = ref('')
const replyPreview = ref(false)
const replyInput = ref(null)

const hasMore = computed(() => comments.value.length < total.value)

/** 预览 HTML（空内容时给提示） */
function previewHtml(content) {
  return renderMarkdown(content) || '<p class="md-empty-hint mb-0">暂无预览内容</p>'
}

/**
 * Markdown 快捷插入（包裹选中文字 / 插入模板）
 * @param {string} action 动作名
 * @param {'main'|'reply'} target 目标编辑器
 */
function applyMd(action, target) {
  const el = target === 'main' ? mainInput.value : replyInput.value
  if (!el) return
  const draftRef = target === 'main' ? draft : replyDraft
  const text = draftRef.value
  const start = el.selectionStart ?? text.length
  const end = el.selectionEnd ?? text.length
  const selected = text.slice(start, end)
  let insert = ''
  switch (action) {
    case 'bold': insert = `**${selected || '加粗文本'}**`; break
    case 'italic': insert = `*${selected || '斜体文本'}*`; break
    case 'strike': insert = `~~${selected || '删除线文本'}~~`; break
    case 'code': insert = `\`${selected || '代码'}\``; break
    case 'codeblock': insert = `\`\`\`\n${selected || '代码块'}\n\`\`\``; break
    case 'link': insert = `[${selected || '链接文字'}](https://)`; break
    case 'image': insert = `![${selected || '图片描述'}](https://)`; break
    case 'quote': insert = (selected || '引用内容').split('\n').map((l) => `> ${l}`).join('\n'); break
    case 'list': insert = (selected || '列表项').split('\n').map((l) => `- ${l}`).join('\n'); break
  }
  draftRef.value = text.slice(0, start) + insert + text.slice(end)
  // 恢复焦点并把光标移到插入内容之后
  nextTick(() => {
    el.focus()
    const pos = start + insert.length
    el.setSelectionRange(pos, pos)
  })
}

async function fetchComments(targetPage) {
  const res = await fetch(
    `${API_BASE}/api/v2/comments?targetType=${encodeURIComponent(props.targetType)}&targetKey=${encodeURIComponent(props.targetKey)}&page=${targetPage}&pageSize=${pageSize}`
  )
  if (!res.ok) throw new Error('加载评论失败')
  const json = await res.json()
  const data = json?.data || {}
  return { list: data.list || [], total: data.total || 0 }
}

// 竞态守卫：切换评论对象时旧请求晚到不得覆盖新评论（防止 A 应用的评论写到 B 上）
let loadSeq = 0

async function load() {
  const seq = ++loadSeq
  loading.value = true
  page.value = 1
  try {
    const { list, total: t } = await fetchComments(1)
    if (seq !== loadSeq) return
    comments.value = list
    total.value = t
  } catch {
    if (seq !== loadSeq) return
    comments.value = []
    total.value = 0
  } finally {
    if (seq === loadSeq) loading.value = false
  }
}

async function loadMore() {
  const seq = loadSeq
  loadingMore.value = true
  try {
    const next = page.value + 1
    const { list } = await fetchComments(next)
    if (seq !== loadSeq) return
    comments.value.push(...list)
    page.value = next
  } catch {
    // 加载失败保持原状
  } finally {
    if (seq === loadSeq) loadingMore.value = false
  }
}

/** 发表顶层评论 */
async function submit() {
  const content = draft.value.trim()
  if (!content || submitting.value) return
  submitting.value = true
  try {
    // 提交前确保后端会话 Cookie 存在（页面加载时的会话同步可能失败或未完成）
    const hasSession = await ensureBackendSession()
    if (!hasSession) {
      throw new Error('登录会话已失效，请点击登录后重试')
    }
    const res = await fetch(`${API_BASE}/api/v2/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ targetType: props.targetType, targetKey: props.targetKey, content }),
    })
    const json = await res.json()
    if (!res.ok) {
      throw new Error(json?.message || '发表失败')
    }
    draft.value = ''
    showPreview.value = false
    await load()
  } catch (err) {
    showAlert(err.message || '发表失败，请稍后重试', { title: '发表失败', variant: 'danger' })
  } finally {
    submitting.value = false
  }
}

/** 打开回复模态框（回复的“回复”仍归属该顶层评论，仅一级回复） */
function startReply(comment) {
  replyTarget.value = comment
  replyDraft.value = ''
  replyPreview.value = false
  nextTick(() => replyInput.value?.focus())
}

function closeReply() {
  replyTarget.value = null
}

/** 发表回复 */
async function submitReply() {
  const content = replyDraft.value.trim()
  if (!content || submitting.value || !replyTarget.value) return
  submitting.value = true
  try {
    const hasSession = await ensureBackendSession()
    if (!hasSession) {
      throw new Error('登录会话已失效，请点击登录后重试')
    }
    const res = await fetch(`${API_BASE}/api/v2/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        targetType: props.targetType,
        targetKey: props.targetKey,
        content,
        parentId: replyTarget.value.id,
      }),
    })
    const json = await res.json()
    if (!res.ok) {
      throw new Error(json?.message || '发表失败')
    }
    closeReply()
    await load()
  } catch (err) {
    showAlert(err.message || '发表失败，请稍后重试', { title: '发表失败', variant: 'danger' })
  } finally {
    submitting.value = false
  }
}

// Esc 关闭模态框
function onKeydown(e) {
  if (e.key === 'Escape' && replyTarget.value) closeReply()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

function formatTime(value) {
  if (!value) return ''
  const d = new Date(value)
  const diff = Date.now() - d.getTime()
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes} 分钟前`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} 小时前`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days} 天前`
  return d.toLocaleDateString('zh-CN')
}

// 评论对象变化时重新加载（切换发行版 / 文档 / 应用）
watch(() => [props.targetType, props.targetKey], load, { immediate: true })
</script>

<style scoped>
.comments {
  padding-top: 1.5rem;
}

.comments-header {
  border-bottom: 2px solid #00449e;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
}

.comments-count {
  font-size: 0.9rem;
  font-weight: 400;
}

.comments-editor {
  margin-bottom: 1.25rem;
}

.comments-editor textarea {
  resize: vertical;
  min-height: 80px;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}

/* ===== Markdown 快捷工具栏 ===== */
.md-toolbar {
  border: 1px solid #dee2e6;
  border-bottom: none;
  border-radius: 0.375rem 0.375rem 0 0;
  background: #f8f9fa;
  padding: 0.25rem 0.4rem;
}

.md-tool {
  border: none;
  background: transparent;
  color: #495057;
  border-radius: 4px;
  padding: 0.15rem 0.45rem;
  font-size: 0.95rem;
  line-height: 1.4;
}

.md-tool:hover {
  background: #e9ecef;
  color: #212529;
}

.md-sep {
  width: 1px;
  height: 1rem;
  background: #dee2e6;
  margin: 0 0.2rem;
  align-self: center;
}

.md-preview-toggle {
  border: none;
  background: transparent;
  color: #00449e;
  font-size: 0.8rem;
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
}

.md-preview-toggle:hover,
.md-preview-toggle.active {
  background: #e7eeff;
}

.md-preview {
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  background: #fff;
  min-height: 80px;
  padding: 0.6rem 0.8rem;
}

.md-empty-hint {
  color: #adb5bd;
}

/* ===== 模态框 ===== */
.cm-overlay {
  position: fixed;
  inset: 0;
  z-index: 1055;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 3.5rem 1rem 1.5rem;
  overflow-y: auto;
}

.cm-dialog {
  background: #fff;
  border-radius: 0.75rem;
  width: 100%;
  max-width: 640px;
  box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.2);
  animation: cm-in 0.15s ease-out;
}

@keyframes cm-in {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.cm-header {
  padding: 0.8rem 1rem;
  border-bottom: 1px solid #f1f3f5;
}

.cm-title {
  font-size: 0.95rem;
}

.cm-body {
  padding: 0.75rem 1rem 0.25rem;
}

.cm-footer {
  padding: 0.5rem 1rem 0.9rem;
}

/* ===== 未登录引导 / 列表 ===== */
.comments-login-hint {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 0.375rem;
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  margin-bottom: 1.25rem;
}

.comments-login-hint a {
  color: #00449e;
  font-weight: 500;
}

.comments-empty {
  text-align: center;
  padding: 2rem 0;
  font-size: 0.9rem;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.comment-item {
  border-bottom: 1px solid #f1f3f5;
  padding-bottom: 0.75rem;
}

.comment-author {
  font-weight: 600;
  font-size: 0.9rem;
  color: #212529;
}

/* 评论者头像（跟随 Jumbotron 账号资料） */
.comment-avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.comment-time {
  font-size: 0.8rem;
}

.comment-content {
  font-size: 0.925rem;
  line-height: 1.6;
  word-break: break-word;
}

/* ===== Markdown 内容样式（v-html 渲染，需 :deep 穿透） ===== */

/* 图片：限制尺寸避免撑爆版面，点击可看原图 */
.comment-content :deep(img) {
  max-width: 100%;
  max-height: 320px;
  width: auto;
  border-radius: 6px;
  border: 1px solid #dee2e6;
  cursor: zoom-in;
}

/* 行内代码 */
.comment-content :deep(code) {
  background: #f1f3f5;
  border-radius: 4px;
  padding: 0.1em 0.4em;
  font-size: 0.85em;
}

/* 代码块 */
.comment-content :deep(pre) {
  background: #f6f8fa;
  border: 1px solid #e1e4e8;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  overflow-x: auto;
  font-size: 0.85rem;
  line-height: 1.5;
  margin: 0.5rem 0;
}

.comment-content :deep(pre code) {
  background: transparent;
  padding: 0;
  font-size: inherit;
}

/* 引用 */
.comment-content :deep(blockquote) {
  border-left: 3px solid #00449e;
  background: #f0f4ff;
  margin: 0.5rem 0;
  padding: 0.35rem 0.9rem;
  border-radius: 0 6px 6px 0;
  color: #495057;
}

/* 表格 */
.comment-content :deep(table) {
  border-collapse: collapse;
  margin: 0.5rem 0;
  font-size: 0.875rem;
  display: block;
  overflow-x: auto;
}

.comment-content :deep(th),
.comment-content :deep(td) {
  border: 1px solid #dee2e6;
  padding: 0.35rem 0.7rem;
}

.comment-content :deep(th) {
  background: #f8f9fa;
}

/* 其他块级元素间距 */
.comment-content :deep(p) {
  margin-bottom: 0.4rem;
}

.comment-content :deep(p:last-child) {
  margin-bottom: 0;
}

.comment-content :deep(ul),
.comment-content :deep(ol) {
  margin: 0.4rem 0;
  padding-left: 1.4rem;
}

.comment-content :deep(a) {
  color: #00449e;
}

.comment-reply-link {
  font-size: 0.8rem;
  color: #00449e;
  text-decoration: none;
}

.comment-reply-link:hover {
  text-decoration: underline;
}

.comment-replies {
  margin-top: 0.75rem;
  margin-left: 1.25rem;
  padding-left: 0.75rem;
  border-left: 2px solid #e9ecef;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.comment-item.reply {
  border-bottom: none;
  padding-bottom: 0;
}
</style>
