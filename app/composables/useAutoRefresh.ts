import { createSharedComposable } from '@vueuse/core'

const _useAutoRefresh = () => {
  const isAutoRefreshEnabled = ref(true)
  const lastRefreshed = ref(new Date())
  const refreshCallbacks: (() => void)[] = []

  let intervalId: ReturnType<typeof setInterval> | null = null

  const triggerRefresh = () => {
    lastRefreshed.value = new Date()
    refreshCallbacks.forEach(cb => cb())
  }

  const startRefresh = () => {
    if (intervalId) clearInterval(intervalId)
    intervalId = setInterval(() => {
      if (isAutoRefreshEnabled.value) {
        triggerRefresh()
      }
    }, 30000)
  }

  const stopRefresh = () => {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  const onRefresh = (callback: () => void) => {
    refreshCallbacks.push(callback)
  }

  if (import.meta.client) {
    startRefresh()
  }

  return {
    isAutoRefreshEnabled,
    lastRefreshed,
    onRefresh,
    triggerRefresh,
    startRefresh,
    stopRefresh
  }
}

export const useAutoRefresh = createSharedComposable(_useAutoRefresh)
