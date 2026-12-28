// Bootstrap 只在客户端访问 DOM，组件卸载时一并清理事件和浮层。
export function useBootstrap(name, element, options) {
  const { $bootstrap } = useNuxtApp()
  const instance = shallowRef(null)
  onMounted(() => {
    instance.value = $bootstrap[name].getOrCreateInstance(element.value, options)
  })
  onBeforeUnmount(() => {
    instance.value?.dispose()
    instance.value = null
  })
  return instance
}
