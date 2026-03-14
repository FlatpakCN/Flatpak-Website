<template>
  <div class="press">
    <Banner title="媒体信息" />
    <section class="py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <p class="lead mb-5">我们非常乐意回答记者和技术作者的问题，也可以安排采访机会。</p>

            <div class="card mb-5 shadow-sm">
              <div class="card-body">
                <h4 class="card-title mb-4">新闻发布</h4>
                <ul class="list-unstyled">
                  <li class="mb-2">2018年8月20日</li>
                  <li class="mb-2">2016年6月21日</li>
                </ul>
              </div>
            </div>

            <div class="card mb-5 shadow-sm">
              <div class="card-body">
                <h4 class="card-title mb-4">图形资源与Logo</h4>
                <p class="mb-3">Flatpak Logo 采用 Creative Commons Attribution 3.0 许可协议，你可以在这里下载：</p>
                <a href="/img/flatpak-logos.zip" class="btn btn-primary">下载Logo资源包</a>
              </div>
            </div>

            <div class="card shadow-sm">
              <div class="card-body">
                <h4 class="card-title mb-4">联系我们</h4>
                <p class="mb-3">媒体咨询，包括评论请求和采访请求，可以发送邮件至：</p>
                <a href="mailto:press@flatpak.org" class="btn btn-outline-primary">press@flatpak.org</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Banner from '../components/Banner.vue'

export default {
  name: 'Press',
  components: {
    Banner
  }
}
</script>