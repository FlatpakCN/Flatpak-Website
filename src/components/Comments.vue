<template>
  <div class="comments">
    <div class="comments-header d-flex align-items-center justify-content-between">
      <h5 class="mb-0">评论 <span v-if="total > 0" class="text-muted comments-count">({{ total }})</span></h5>
      <span v-if="!authState.ready" class="text-muted small">检测登录中...</span>
    </div>

    <!-- 发表框（仅登录用户可见） -->
    <div v-if="authState.ready && authState.authenticated" class="comments-editor">
      <!-- 回复提示 -->
      <div v-if="replyTo" class="comments-replying">
        回复 <strong>@{{ replyTo.author.displayName }}</strong>
        <button type="button" class="btn-close btn-close-sm ms-1" aria-label="取消回复" @click="cancelReply"></button>
      </div>
      <textarea
        v-model="draft"
        class="form-control"
        rows="3"
        :placeholder="replyTo ? `回复 @${replyTo.author.displayName}...` : '发表你的评论...（支持 Markdown）'"
        maxlength="2000"
        :disabled="submitting"
      ></textarea>
      <div class="d-flex align-items-center justify-content-between mt-2">
        <span class="text-muted small">{{ draft.length }} / 2000</span>
        <div class="d-flex gap-2">
          <button v-if="replyTo" type="button" class="btn btn-sm btn-outline-secondary" :disabled="submitting" @click="cancelReply">取消</button>
          <button
            type="button"
            class="btn btn-sm btn-primary"
            :disabled="submitting || !draft.trim()"
            @click="submit"
          >
            <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
            {{ replyTo ? '回复' : '发表评论' }}
          </button>
        </div>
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
            <span class="comment-author">{{ comment.author.displayName }}</span>
            <span v-if="comment.isPinned" class="badge rounded-pill text-bg-primary">置顶</span>
            <span class="comment-time text-muted">{{ formatTime(comment.createdAt) }}</span>
          </div>
          <div class="comment-content markdown-body" v-html="renderMarkdown(comment.content)"></div>
          <!-- 回复按钮（仅登录用户） -->
          <div v-if="authState.ready && authState.authenticated" class="mt-1">
            <a href="#" class="comment-reply-link" @click.prevent="startReply(comment)">回复</a>
          </div>

          <!-- 一级回复 -->
          <div v-if="comment.replies.length" class="comment-replies">
            <div v-for="reply in comment.replies" :key="reply.id" class="comment-item reply">
              <div class="d-flex align-items-center gap-2 mb-1">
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
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { authState, signIn, ensureBackendSession, API_BASE } from '../services/logto.js'
import { renderMarkdown } from '../utils/markdown.js'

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
const draft = ref('')
const replyTo = ref(null)

const hasMore = computed(() => comments.value.length < total.value)

async function fetchComments(targetPage) {
  const res = await fetch(
    `${API_BASE}/api/v2/comments?targetType=${encodeURIComponent(props.targetType)}&targetKey=${encodeURIComponent(props.targetKey)}&page=${targetPage}&pageSize=${pageSize}`
  )
  if (!res.ok) throw new Error('加载评论失败')
  const json = await res.json()
  const data = json?.data || {}
  return { list: data.list || [], total: data.total || 0 }
}

async function load() {
  loading.value = true
  page.value = 1
  try {
    const { list, total: t } = await fetchComments(1)
    comments.value = list
    total.value = t
  } catch {
    comments.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

async function loadMore() {
  loadingMore.value = true
  try {
    const next = page.value + 1
    const { list } = await fetchComments(next)
    comments.value.push(...list)
    page.value = next
  } catch {
    // 加载失败保持原状
  } finally {
    loadingMore.value = false
  }
}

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
      body: JSON.stringify({
        targetType: props.targetType,
        targetKey: props.targetKey,
        content,
        parentId: replyTo.value ? replyTo.value.id : undefined,
      }),
    })
    const json = await res.json()
    if (!res.ok) {
      throw new Error(json?.message || '发表失败')
    }
    draft.value = ''
    cancelReply()
    await load()
  } catch (err) {
    alert(err.message || '发表失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}

function startReply(comment) {
  replyTo.value = comment
  // 回复的“回复”仍归属该顶层评论（仅一级回复）
  draft.value = ''
}

function cancelReply() {
  replyTo.value = null
}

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
}

.comments-replying {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  color: #00449e;
  background: #f0f4ff;
  border-radius: 0.375rem;
  padding: 0.25rem 0.6rem;
  margin-bottom: 0.5rem;
}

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
