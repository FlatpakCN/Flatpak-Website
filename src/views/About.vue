<template>
  <div class="about">
    <Banner title="关于我们" />
    
    <!-- 关于我们内容 -->
    <section class="py-5">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h2>FlatpakCN 中文网（扁平包）</h2>
            <p class="fs-6">FlatpakCN 是一个专注于 Flatpak 应用分发的中文网站，致力于为用户提供方便、安全的应用安装体验。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Banner from '../components/Banner.vue'

export default {
  name: 'About',
  components: {
    Banner
  }
}
</script>