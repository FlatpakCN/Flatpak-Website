<template>
  <div class="faq">
    <Banner title="常见问题" />
    <section class="py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-lg-10">
            <div class="accordion" id="faqAccordion">
              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading1">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="false" aria-controls="collapse1">
                    为什么叫 Flatpak？
                  </button>
                </h2>
                <div id="collapse1" class="accordion-collapse collapse" aria-labelledby="heading1" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    IKEA 是全球知名品牌，它的成功部分归功于开发并完善了家具平板包装的理念，与竞争对手相比，这为他们带来了巨大的成本节约和效率提升。当我们需要为瑞典人 Alex Larsson 开发的打包技术命名时，我们认为 Flatpak 既能体现他的国籍，又是对 IKEA 成功的致敬，同时也能强烈地表达出我们认为这项新打包技术对 Linux 桌面具有革命性意义的看法。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading2">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                    Flatpak 技术的起源是什么？
                  </button>
                </h2>
                <div id="collapse2" class="accordion-collapse collapse" aria-labelledby="heading2" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Flatpak 技术融合了其创建者 Alexander Larsson 在长期担任 Linux 桌面开发者以及在 Red Hat 从事容器技术工作期间积累的大量经验。Flatpak 构建在 Linux 内核中的 cgroups、命名空间、绑定挂载和 seccomp 等现有技术之上，还使用了 Project Atomic 的 OSTree 以及开放容器倡议（OCI）开发的 OCI 格式。它还催生了 Bubblewrap 等新技术，该技术在 Flatpak 和 Project Atomic 之间共享。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading3">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                    Flatpak 是否绑定到 GNOME？
                  </button>
                </h2>
                <div id="collapse3" class="accordion-collapse collapse" aria-labelledby="heading3" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    不。虽然 Flatpak 是由长期参与 GNOME 社区的人员开发的，但它并不绑定到任何桌面环境。事实上，它的设计明确目标是允许使用应用开发者想要的任何库栈或编程语言来构建应用。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading4">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                    Flatpak 是否绑定到 Fedora？
                  </button>
                </h2>
                <div id="collapse4" class="accordion-collapse collapse" aria-labelledby="heading4" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    不。事实上，Flatpak 甚至 Flathub 在 Endless OS 和 Linux Mint 上是默认启用的。开发 Flatpak 的人员长期以来一直在为 Debian、Fedora 等 Linux 发行版做贡献，解决为这些平台分发应用时遇到的问题。Flatpak 是为发行版无关而构建的，可以部署在任何 Linux 操作系统上。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading5">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                    Flatpak 是否只能在 Linux 上使用？
                  </button>
                </h2>
                <div id="collapse5" class="accordion-collapse collapse" aria-labelledby="heading5" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    是的。我们明确使用了 Linux 内核的许多特性（绑定挂载、命名空间、seccomp 等）来创建 Flatpak 应用运行的沙箱。在其他内核上使用等效技术是可能的，但这需要大量的工作，我们目前不把这作为优先事项。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading6">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse6" aria-expanded="false" aria-controls="collapse6">
                    Flatpak 是否依赖 systemd？
                  </button>
                </h2>
                <div id="collapse6" class="accordion-collapse collapse" aria-labelledby="heading6" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    不。0.6.10 之前的 Flatpak 版本依赖 systemd 来设置 cgroups，但现在不再需要了。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading7">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse7" aria-expanded="false" aria-controls="collapse7">
                    Flatpak 和 xdg-app 是同一个东西吗？
                  </button>
                </h2>
                <div id="collapse7" class="accordion-collapse collapse" aria-labelledby="heading7" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    是的，xdg-app 是开发期间使用的名称，我们希望有一个比 xdg-app 更具吸引力和辨识度的名称，所以在 Flatpak 正式发布 ready for use 时，我们选择了这个更易于理解和有趣的名称。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading8">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse8" aria-expanded="false" aria-controls="collapse8">
                    Flatpak 是容器技术吗？
                  </button>
                </h2>
                <div id="collapse8" class="accordion-collapse collapse" aria-labelledby="heading8" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    可以是，但不一定。由于桌面应用在容器内运行需要进行大量修改才能可用，因此在早期阶段，Flatpak 主要作为便捷的库打包技术部署，沙箱/容器化功能会随着时间推移逐步应用到大多数应用。我们通常避免使用容器这个词来描述 Flatpak，因为这容易导致与 Docker、rkt 等技术的比较，而这些技术解决的问题领域差异很大，这种比较很快就会失去技术意义。因此我们更喜欢使用沙箱这个术语。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading9">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse9" aria-expanded="false" aria-controls="collapse9">
                    Flatpak 和 freedesktop.org 的技术如桌面文件、AppStream 元数据有什么关系？
                  </button>
                </h2>
                <div id="collapse9" class="accordion-collapse collapse" aria-labelledby="heading9" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    这些标准是 Flatpak 定义中的强制性部分。通过依赖这些标准，我们建立在 Linux 下多年的技术投入和支持之上。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading10">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse10" aria-expanded="false" aria-controls="collapse10">
                    Flatpak 可以在服务器上使用吗？
                  </button>
                </h2>
                <div id="collapse10" class="accordion-collapse collapse" aria-labelledby="heading10" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Flatpak 设计为在桌面会话中运行，依赖于某些会话服务，如 D-Bus 会话总线，以及可选的 systemd --user 实例。这使得 Flatpak 不太适合服务器场景。不过 Flatpak 的构建功能可以在会话外正常运行，所以你可以在服务器上构建 Flatpak 应用。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading11">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse11" aria-expanded="false" aria-controls="collapse11">
                    Flatpak 与其他桌面隔离框架兼容吗？
                  </button>
                </h2>
                <div id="collapse11" class="accordion-collapse collapse" aria-labelledby="heading11" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    一般来说，非特权容器系统不能嵌套，因为在沙箱内运行的任何程序都没有设置沙箱所需的权限，也没有任何提升权限的能力。例如，Firejail 永远不能在 Flatpak 内部工作，因为它是 setuid 的。话虽如此，同时使用多个沙箱框架并不会让系统更安全，所以尝试嵌套这类技术没有什么意义。当然，Flatpak 和 Flatpak 应用可以与以其他方式打包的应用在同一主机系统上共存。
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading12">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse12" aria-expanded="false" aria-controls="collapse12">
                    有没有支持 Flatpak 的 IDE？
                  </button>
                </h2>
                <div id="collapse12" class="accordion-collapse collapse" aria-labelledby="heading12" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    有！3.22.4 及更高版本的 GNOME Builder 包含对 flatpak-builder 清单的支持。这确保你的项目使用你选择的 Flatpak 运行时和任何外部依赖项构建。还支持在 Flatpak 内部运行应用。通过在与用户完全相同的环境中开发应用，你可以在那些"在我这能用"的 bug 到达用户之前就修复它们！
                  </div>
                </div>
              </div>

              <div class="accordion-item mb-3">
                <h2 class="accordion-header" id="heading13">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse13" aria-expanded="false" aria-controls="collapse13">
                    我可以在 GitHub 上托管我的 Flatpak 应用吗？
                  </button>
                </h2>
                <div id="collapse13" class="accordion-collapse collapse" aria-labelledby="heading13" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Flatpak 仓库目前还不能方便地放在 GitHub 上。作为替代方案，你可以创建单文件捆绑包，作为"发布"上传到 GitHub。请注意，与仓库相比，捆绑包有一些缺点。另一个选择是将你的应用发布到 Flathub，这样你的用户就可以获得更新。
                  </div>
                </div>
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
  name: 'Faq',
  components: {
    Banner
  }
}
</script>