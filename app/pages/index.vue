<script setup lang="ts">
import { formatTimeAgo } from '@vueuse/core'
import type { HoudiniUser } from '~/types'

const { isNotificationsSlideoverOpen } = useDashboard()
const { lastRefreshed, triggerRefresh } = useAutoRefresh()

const { data: users } = await useFetch<HoudiniUser[]>('/api/houdini-users')

const isRefreshing = ref(false)

async function onRefreshClick() {
  isRefreshing.value = true
  triggerRefresh()
  setTimeout(() => {
    isRefreshing.value = false
  }, 1000)
}
</script>

<template>
  <UDashboardPanel id="home">
    <template #header>
      <UDashboardNavbar :ui="{ right: 'gap-3' }">
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #title>
          <div class="flex items-center gap-2">
            <span class="gradient-text font-bold text-lg">Houdini Live Panel</span>
            <span class="live-dot" />
          </div>
        </template>

        <template #right>
          <div class="hidden sm:flex items-center gap-2 text-xs text-muted">
            <UButton
              icon="i-lucide-refresh-cw"
              color="neutral"
              variant="ghost"
              size="xs"
              square
              :class="{ 'animate-spin': isRefreshing }"
              @click="onRefreshClick()"
            />
            <span>{{ formatTimeAgo(lastRefreshed) }}</span>
          </div>

          <UTooltip
            text="Notifications"
            :shortcuts="['N']"
          >
            <UButton
              color="neutral"
              variant="ghost"
              square
              @click="isNotificationsSlideoverOpen = true"
            >
              <UChip
                color="error"
                inset
              >
                <UIcon
                  name="i-lucide-bell"
                  class="size-5 shrink-0"
                />
              </UChip>
            </UButton>
          </UTooltip>

          <UButton
            label="Logout"
            icon="i-lucide-log-out"
            color="neutral"
            variant="ghost"
          />
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <HomeStats />

      <HomeWorldMap
        v-if="users"
        :users="users"
        class="mt-6"
      />

      <HomeUserManagement class="mt-6" />

      <HomeAnalytics class="mt-6" />
    </template>
  </UDashboardPanel>
</template>
