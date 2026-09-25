<template>
  <div id="app-wrapper">
    <Navbar />
    <!-- QQ 群交流常驻公告（每次访问显示，可临时关闭；点击查看入群二维码） -->
    <div
      v-if="!qqNoticeDismissed"
      class="alert alert-primary rounded-0 mb-0 d-flex align-items-center justify-content-center gap-2 py-2 small"
      role="alert"
    >
      <i class="bi bi-chat-dots" aria-hidden="true"></i>
      <span>
        欢迎加入 <strong>FlatpakCN 交流 QQ 群</strong>（群号 243464338），一起交流使用心得与汉化进展。
      </span>
      <a href="#" class="alert-link text-nowrap" @click.prevent="qqNoticeOpen = true">查看入群二维码</a>
      <button
        type="button"
        class="btn-close"
        aria-label="关闭公告"
        @click="qqNoticeDismissed = true"
      ></button>
    </div>
    <router-view />
    <Footer />
    <AlertModal />

    <!-- QQ 群二维码模态框（手动控制显隐，同 AlertModal 模式） -->
    <Teleport to="body">
      <div
        v-if="qqNoticeOpen"
        class="modal fade show"
        tabindex="-1"
        style="display: block;"
        @click.self="qqNoticeOpen = false"
      >
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title"><i class="bi bi-chat-dots me-2"></i>加入 QQ 群交流</h5>
              <button type="button" class="btn-close" aria-label="关闭" @click="qqNoticeOpen = false"></button>
            </div>
            <div class="modal-body text-center">
              <img
                src="/qq-group.jpg"
                alt="FlatpakCN 交流 QQ 群二维码（群号 243464338）"
                class="qq-notice-qr"
              />
              <p class="text-secondary small mb-0 mt-2">
                扫描二维码加入群聊，群号：<strong>243464338</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div v-if="qqNoticeOpen" class="modal-backdrop fade show"></div>
    </Teleport>
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import AlertModal from './components/AlertModal.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    Footer,
    AlertModal
  },
  data() {
    return {
      // QQ 群常驻公告：qqNoticeDismissed 关闭横幅（本次访问内不再显示），qqNoticeOpen 控制二维码模态框
      qqNoticeDismissed: false,
      qqNoticeOpen: false
    }
  }
}
</script>

<style>
/* 全局样式 */
#app-wrapper {
  padding-top: 76px; /* 为固定导航栏留出空间 */
}

.home, .distro, .about {
  min-height: calc(100vh - 342px); /* 减去导航栏和页脚的高度 */
}

/* 卡片 / 下拉菜单：参考 Apps 站风格——去边框，统一阴影 */
/* 主站页面为纯白底，阴影需比 Apps 站更明显才能区分层级 */
:root {
  --app-shadow: 0 2px 12px rgba(0, 0, 0, 0.16);
}
.card {
  border: none;
  box-shadow: var(--app-shadow);
}
.dropdown-menu {
  border: none;
  box-shadow: var(--app-shadow);
}

/* QQ 群公告二维码：竖长图限高自适应，圆角卡片式呈现 */
.qq-notice-qr {
  max-height: 60vh;
  max-width: 100%;
  height: auto;
  border-radius: 0.75rem;
}
</style>
