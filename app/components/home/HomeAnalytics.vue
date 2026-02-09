<script setup lang="ts">
import { formatTimeAgo } from '@vueuse/core'
import type { AnalyticsData } from '~/types'

const { data: analytics, refresh } = await useFetch<AnalyticsData>('/api/analytics')

const { onRefresh } = useAutoRefresh()
onRefresh(refresh)

const deviceTotal = computed(() => {
  if (!analytics.value?.deviceDistribution) return 1
  const d = analytics.value.deviceDistribution
  return d.mobile + d.desktop + d.tablet
})

const clickTotal = computed(() => {
  if (!analytics.value?.clickStats) return 1
  const c = analytics.value.clickStats
  return c.telegram + c.discord + c.browser
})

function pct(value: number, total: number): number {
  return Math.round((value / total) * 100)
}

const deviceItems = computed(() => {
  if (!analytics.value?.deviceDistribution) return []
  const d = analytics.value.deviceDistribution
  return [
    { label: 'Mobile', icon: 'i-lucide-smartphone', value: d.mobile, color: '#f97316' },
    { label: 'Desktop', icon: 'i-lucide-monitor', value: d.desktop, color: '#22c55e' },
    { label: 'Tablet', icon: 'i-lucide-tablet', value: d.tablet, color: '#a855f7' }
  ]
})

const clickItems = computed(() => {
  if (!analytics.value?.clickStats) return []
  const c = analytics.value.clickStats
  return [
    { label: 'Telegram', icon: 'i-simple-icons-telegram', value: c.telegram, color: '#3b82f6' },
    { label: 'Discord', icon: 'i-simple-icons-discord', value: c.discord, color: '#8b5cf6' },
    { label: 'Browser', icon: 'i-lucide-globe', value: c.browser, color: '#f97316' }
  ]
})
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
    <!-- Device Distribution -->
    <div class="glass-card p-5">
      <p class="text-sm font-semibold text-highlighted section-title mb-5">
        Device Distribution
      </p>

      <div
        v-if="analytics?.deviceDistribution"
        class="space-y-4"
      >
        <div
          v-for="item in deviceItems"
          :key="item.label"
          class="space-y-2"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <UIcon
                :name="item.icon"
                class="size-4"
                :style="{ color: item.color }"
              />
              <span class="text-sm text-muted">{{ item.label }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span
                class="text-sm font-bold"
                :style="{ color: item.color }"
              >
                {{ item.value }}
              </span>
              <span class="text-xs text-stone-500">
                {{ pct(item.value, deviceTotal) }}%
              </span>
            </div>
          </div>
          <div class="progress-track">
            <div
              class="progress-fill"
              :style="{
                'width': `${pct(item.value, deviceTotal)}%`,
                '--bar-from': item.color,
                '--bar-to': item.color + 'cc'
              }"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Click Statistics -->
    <div class="glass-card p-5">
      <p class="text-sm font-semibold text-highlighted section-title mb-5">
        Click Statistics
      </p>

      <div
        v-if="analytics?.clickStats"
        class="space-y-4"
      >
        <div
          v-for="item in clickItems"
          :key="item.label"
          class="space-y-2"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <UIcon
                :name="item.icon"
                class="size-4"
                :style="{ color: item.color }"
              />
              <span class="text-sm text-muted">{{ item.label }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span
                class="text-sm font-bold"
                :style="{ color: item.color }"
              >
                {{ item.value.toLocaleString() }}
              </span>
              <span class="text-xs text-stone-500">
                {{ pct(item.value, clickTotal) }}%
              </span>
            </div>
          </div>
          <div class="progress-track">
            <div
              class="progress-fill"
              :style="{
                'width': `${pct(item.value, clickTotal)}%`,
                '--bar-from': item.color,
                '--bar-to': item.color + 'cc'
              }"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="glass-card p-5">
      <p class="text-sm font-semibold text-highlighted section-title mb-5">
        Recent Activity
      </p>

      <div
        v-if="analytics?.recentSessions"
        class="relative pl-4 border-l border-stone-800"
      >
        <TransitionGroup
          name="list"
          tag="div"
          class="space-y-4"
        >
          <div
            v-for="(session, idx) in analytics.recentSessions"
            :key="session.id"
            class="relative"
          >
            <div
              class="timeline-dot"
              :class="idx === 0 ? 'timeline-dot-active' : ''"
            />
            <div class="flex items-center justify-between">
              <span class="text-sm text-highlighted font-medium">
                {{ session.username }}
              </span>
              <time
                :datetime="session.timestamp"
                class="text-muted text-xs"
                v-text="formatTimeAgo(new Date(session.timestamp))"
              />
            </div>
          </div>
        </TransitionGroup>
      </div>
    </div>
  </div>
</template>
