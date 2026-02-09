<script setup lang="ts">
import { useTransition } from '@vueuse/core'
import type { KioskStats } from '~/types'

const { data: kioskStats, refresh } = await useFetch<KioskStats>('/api/kiosk-stats')

const { onRefresh } = useAutoRefresh()
onRefresh(refresh)

const rawTotalUsers = ref(0)
const rawRunningContainers = ref(0)
const rawTotalSessions = ref(0)
const rawMobileDevices = ref(0)

const animatedTotalUsers = useTransition(rawTotalUsers, { duration: 800 })
const animatedRunningContainers = useTransition(rawRunningContainers, { duration: 800 })
const animatedTotalSessions = useTransition(rawTotalSessions, { duration: 1200 })
const animatedMobileDevices = useTransition(rawMobileDevices, { duration: 800 })

watch(kioskStats, (val) => {
  if (!val) return
  rawTotalUsers.value = val.totalUsers
  rawRunningContainers.value = val.runningContainers
  rawTotalSessions.value = val.totalSessions
  rawMobileDevices.value = val.mobileDevices
}, { immediate: true })

const stats = computed(() => [
  {
    title: 'Total Users',
    icon: 'i-lucide-users',
    value: Math.round(animatedTotalUsers.value),
    accentFrom: '#f97316',
    accentTo: '#fb923c',
    delay: 'animate-fade-in-delay-1'
  },
  {
    title: 'Running Containers',
    icon: 'i-lucide-server',
    value: Math.round(animatedRunningContainers.value),
    accentFrom: '#22c55e',
    accentTo: '#4ade80',
    delay: 'animate-fade-in-delay-2'
  },
  {
    title: 'Total Sessions',
    icon: 'i-lucide-activity',
    value: Math.round(animatedTotalSessions.value).toLocaleString(),
    accentFrom: '#f97316',
    accentTo: '#ea580c',
    delay: 'animate-fade-in-delay-3'
  },
  {
    title: 'Mobile Devices',
    icon: 'i-lucide-smartphone',
    value: Math.round(animatedMobileDevices.value),
    accentFrom: '#a855f7',
    accentTo: '#c084fc',
    delay: 'animate-fade-in-delay-4'
  }
])
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
    <div
      v-for="(stat, index) in stats"
      :key="index"
      class="stat-card card-accent-bottom p-5 sm:p-6 animate-fade-in"
      :class="stat.delay"
      :style="{
        '--accent-from': stat.accentFrom,
        '--accent-to': stat.accentTo
      }"
    >
      <div class="flex items-center justify-between mb-4">
        <span class="text-sm sm:text-base font-medium text-muted tracking-wide">
          {{ stat.title }}
        </span>
        <div
          class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center"
          :style="{ background: `linear-gradient(135deg, ${stat.accentFrom}20, ${stat.accentTo}10)` }"
        >
          <UIcon
            :name="stat.icon"
            class="size-5 sm:size-6"
            :style="{ color: stat.accentFrom }"
          />
        </div>
      </div>
      <span
        class="text-[28px] sm:text-[34px] font-bold leading-none counter-value"
        :style="{ color: stat.accentFrom }"
      >
        {{ stat.value }}
      </span>
    </div>
  </div>
</template>
