<template>
  <div class="about">
    <Banner title="关于我们" />
    
    <!-- 关于我们内容 -->
    <section class="py-5">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h2>FlatpakCN 中文网（扁平包）</h2>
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