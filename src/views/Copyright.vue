<template>
  <div class="copyright">
    <Banner title="版权声明" />

    <section class="fp-lattice site-reading-panel">
      <div>
        <p class="text-muted small">最后更新：2026 年 9 月 26 日</p>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">一、本站原创内容</h2>
            <p>本站原创内容（包括中文翻译、教程、页面设计与布局等）版权归 FlatpakCN 所有。欢迎个人与媒体转载本站内容，但请：</p>
            <ul>
              <li>注明出处"FlatpakCN（flatpak.cn）"并保留原文链接；</li>
              <li>不得歪曲、篡改原文内容；</li>
              <li>不得将本站内容用于商业用途；如需商业使用，请事先联系我们获得授权。</li>
            </ul>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">二、Flatpak 官方内容</h2>
            <p>本站引用的 Flatpak 官方内容（包括团队介绍、官方文档等）版权归 Flatpak 项目团队所有，遵循 <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> 许可使用。中文翻译如有疏漏，以英文原文为准。</p>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">三、应用图标与截图</h2>
            <p>本站及应用商店展示的应用图标、名称、截图及其他元数据来自公开的应用仓库，应用商店基于 <a href="https://flathub.org/" target="_blank" rel="noopener">Flathub</a> 的公开数据构建，相关内容版权归各自开发者或权利人所有。这些内容仅在本站用于应用介绍与展示，不代表本站对其拥有任何权利。</p>
            <p class="text-muted small mb-0">如果没有更广泛的 Flatpak 与 Flathub 社区的慷慨支持，本站就不可能存在。我们感谢所有过去和现在的贡献者、赞助者和组织。</p>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">四、商标声明</h2>
            <p>"Flatpak"、Linux 及各发行版名称、其他第三方产品或服务名称，均为其相应权利人的商标。本站对其进行的引用仅为说明性使用，不构成对任何商标权利的主张。</p>
          </div>
        </div>

        <div class="row mb-4">
          <div class="col-12">
            <h2 class="h4 mb-3">五、开源代码</h2>
            <p>本站源代码在 <a href="https://cnb.cool/FlatpakCN/Flatpak-Website" target="_blank" rel="noopener">CNB（云原生构建）</a>上开放，欢迎社区参与共建与反馈问题。</p>
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <h2 class="h4 mb-3">六、侵权处理</h2>
            <p class="mb-0">若您认为本站内容侵犯了您的版权或其他合法权益，请按本站<a href="/infringement">侵权投诉</a>页面说明，通过投诉邮箱向我们发出侵权通知。本站已建立"通知—删除"机制，经核实构成侵权的，将及时删除相关内容。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Banner from '../components/Banner.vue'

export default {
  name: 'Copyright',
  components: {
    Banner
  }
}
</script>
