<template>
  <div class="distro">
    
    <!-- 发行版配置内容 -->
    <section class="py-5">
      <div class="container">
        <div class="row">
          <div class="col-12">
            <h2>选择您的 Linux 发行版</h2>
            <p>Flatpak 在所有主流 Linux 发行版上均可使用。请选择您正在使用的发行版以获取特定的安装和配置说明。</p>
          </div>
        </div>
        
        <!-- 左右两列布局 -->
        <div class="row mt-4">
          <!-- 左侧：发行版列表 -->
          <div class="col-lg-4 mb-4 mb-lg-0">
            <div class="card h-100">
              <div class="card-header">
                <h5 class="mb-0">发行版列表</h5>
              </div>
              <div class="card-body scrollable">
                <div class="list-group">
                  <button 
                    v-for="distro in distros" 
                    :key="distro.id"
                    @click="selectDistro(distro)"
                    :class="['list-group-item', 'list-group-item-action', selectedDistro && selectedDistro.id === distro.id ? 'active' : '']"
                  >
                    <div class="d-flex align-items-center">
                      <img 
                        :src="getDistroIcon(distro.name)" 
                        :alt="distro.name" 
                        class="me-3 distro-icon"
                        v-if="getDistroIcon(distro.name)"
                      >
                      <div class="flex-grow-1">{{ distro.name }}</div>
                      <i class="bi bi-chevron-right" v-if="!selectedDistro || selectedDistro.id !== distro.id"></i>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 右侧：配置说明 -->
          <div class="col-lg-8">
            <div class="card h-100">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">配置说明</h5>
                <span v-if="selectedDistro" class="badge bg-primary">{{ selectedDistro.name }}</span>
              </div>
              <div class="card-body scrollable">
                <!-- 默认提示 -->
                <div v-if="!selectedDistro" class="text-center py-5">
                  <i class="bi bi-info-circle-fill text-primary" style="font-size: 3rem;"></i>
                  <h4 class="mt-3">请选择一个发行版</h4>
                  <p class="text-muted">从左侧列表中选择您的 Linux 发行版以查看详细的配置说明</p>
                </div>
                
                <!-- 选定发行版的配置说明 -->
                <div v-if="selectedDistro">
                  <template v-for="(seg, i) in guideSegments" :key="i">
                    <div v-if="seg.type === 'text'" v-html="seg.content"></div>
                    <CodeBlock v-else :code="seg.content" />
                  </template>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- FlatpakCN 运行时一键安装（位于两个卡片下方） -->
        <div class="row mt-4">
          <div class="col-12">
            <div class="card card-flatpakcn">
              <div class="card-header card-header-green">
                <h5 class="mb-0">安装 FlatpakCN 运行时（可选）</h5>
              </div>
              <div class="card-body">
                <p>想在浏览器里图形化管理 Flatpak 应用？运行以下一键命令安装 FlatpakCN 运行时（自动识别架构、注册开机自启）：</p>
                <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpak-Runtime/-/git/raw/master/scripts/install.sh | sudo sh" />
                <p>安装后访问 <a href="https://apps.flatpak.cn/">应用商店</a> 即可通过网页管理已安装应用。卸载请运行：</p>
                <CodeBlock code="curl -fsSL https://cnb.cool/FlatpakCN/Flatpak-Runtime/-/git/raw/master/scripts/uninstall.sh | sudo sh" />
                <div class="alert alert-primary alert-opensource mb-0 mt-3" role="alert">
                  FlatpakCN 运行时为开源软件，源码仓库：<a href="https://cnb.cool/FlatpakCN/Flatpak-Runtime" class="alert-link" target="_blank" rel="noopener">cnb.cool/FlatpakCN/Flatpak-Runtime</a>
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
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Banner from '../components/Banner.vue'
import CodeBlock from '../components/CodeBlock.vue'
import { distroConfigs, distroIconMap } from '@/config/apps.js'

export default {
  name: 'Distro',
  components: {
    Banner,
    CodeBlock
  },
  setup() {
    const route = useRoute()
    const router = useRouter()
    const selectedDistro = ref(null)
    const distros = distroConfigs

    // 从 URL 参数获取发行版名称，按名称不区分大小写匹配
    function resolveDistro() {
      const name = route.params.distroName
      if (name) {
        const found = distros.find(d => d.name.toLowerCase() === name.toLowerCase())
        if (found) return found
        // 发行版不存在，跳转 404
        router.replace({ name: 'NotFound' })
        return null
      }
      return null
    }

    const guideSegments = computed(() => {
      if (!selectedDistro.value) return []
      const guide = selectedDistro.value.guide
      const codeRegex = /<pre class="bg-light p-3"><code>([\s\S]*?)<\/code><\/pre>/g
      const segments = []
      let lastIndex = 0
      let match

      while ((match = codeRegex.exec(guide)) !== null) {
        if (match.index > lastIndex) {
          segments.push({ type: 'text', content: guide.slice(lastIndex, match.index) })
        }
        const code = match[1].replace(/<br\s*\/?>/gi, '\n')
        segments.push({ type: 'code', content: code })
        lastIndex = match.index + match[0].length
      }

      if (lastIndex < guide.length) {
        segments.push({ type: 'text', content: guide.slice(lastIndex) })
      }

      return segments
    })

    // 监听路由参数变化
    watch(() => route.params.distroName, () => {
      selectedDistro.value = resolveDistro()
    })

    onMounted(() => {
      selectedDistro.value = resolveDistro()
    })

    function selectDistro(distro) {
      const name = distro.name.toLowerCase()
      if (route.params.distroName !== name) {
        router.push({ name: 'Distro', params: { distroName: name } })
      }
    }

    function getDistroIcon(name) {
      const iconName = distroIconMap[name]
      if (iconName) {
        return new URL(`../assets/distro/${iconName}`, import.meta.url).href
      }
      return null
    }

    return {
      selectedDistro,
      distros,
      guideSegments,
      selectDistro,
      getDistroIcon
    }
  }
}
</script>

<style scoped>
/* 卡片边框与导航栏同色 */
.card {
  border-color: #00449e;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #00449e !important;
  color: #fff;
}

/* FlatpakCN 安装卡片：边框与标题栏使用 Bootstrap success 主题色 */
.card-flatpakcn {
  border-color: var(--bs-success) !important;
}

.card-header-green {
  background-color: var(--bs-success) !important;
}

/* 开源提示 alert：更小的字体 */
.alert-opensource {
  font-size: 0.75rem;
}

pre {
  border-radius: 4px;
  overflow-x: auto;
}

.distro-icon {
  width: 32px;
  height: 32px;
  object-fit: contain;
}

.list-group-item {
  border: none;
  border-radius: 0.375rem !important;
  margin-bottom: 0.25rem;
  padding: 0.4rem 0.75rem;
  transition: all 0.2s ease;
}

.card-body.scrollable {
  max-height: 420px;
  overflow-y: auto;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}

.list-group-item.active {
  background-color: #00449e;
  border-color: #00449e;
}

.list-group-item:first-child {
  border-top-left-radius: 0.375rem;
  border-top-right-radius: 0.375rem;
}

.list-group-item:last-child {
  border-bottom-left-radius: 0.375rem;
  border-bottom-right-radius: 0.375rem;
  margin-bottom: 0;
}
</style>