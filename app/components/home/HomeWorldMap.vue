<script setup lang="ts">
import type { HoudiniUser } from '~/types'

const props = defineProps<{
  users: HoudiniUser[]
}>()

const hoveredUser = ref<HoudiniUser | null>(null)
const selectedUser = ref<HoudiniUser | null>(null)

function latLngToXY(lat: number, lng: number): { x: number, y: number } {
  const x = ((lng + 180) / 360) * 100
  const latRad = (lat * Math.PI) / 180
  const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2))
  const y = 50 - (mercN / Math.PI) * 50
  return { x, y }
}

const userDots = computed(() => {
  return (props.users || [])
    .filter(u => u.location)
    .map(u => ({
      ...u,
      pos: latLngToXY(u.location!.lat, u.location!.lng)
    }))
})

function onDotClick(user: HoudiniUser) {
  selectedUser.value = selectedUser.value?.id === user.id ? null : user
}
</script>

<template>
  <div class="dash-card p-5 sm:p-6">
    <div class="flex items-center justify-between mb-5">
      <h3 class="text-base sm:text-lg font-semibold text-highlighted section-title">
        Global Connections
      </h3>
      <div class="flex items-center gap-4 text-xs text-muted">
        <span class="flex items-center gap-1.5">
          <span class="status-dot status-dot-running" />
          Running
        </span>
        <span class="flex items-center gap-1.5">
          <span class="status-dot status-dot-stopped" />
          Stopped
        </span>
        <span class="flex items-center gap-1.5">
          <span class="status-dot status-dot-unknown" />
          Unknown
        </span>
      </div>
    </div>

    <div class="world-map-container">
      <!-- SVG World Map outline -->
      <svg
        class="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- Grid lines -->
        <line
          v-for="i in 5"
          :key="'h-' + i"
          :x1="0"
          :y1="i * 100"
          :x2="1000"
          :y2="i * 100"
          stroke="rgba(249,115,22,0.05)"
          stroke-width="0.5"
        />
        <line
          v-for="i in 9"
          :key="'v-' + i"
          :x1="i * 100 + 50"
          :y1="0"
          :x2="i * 100 + 50"
          :y2="500"
          stroke="rgba(249,115,22,0.05)"
          stroke-width="0.5"
        />
        <!-- Simplified continent outlines -->
        <!-- North America -->
        <path
          d="M120,100 L180,80 L220,90 L260,85 L280,100 L270,120 L260,140 L250,160 L230,180 L200,200 L180,210 L160,200 L140,190 L130,170 L120,150 L115,130 Z"
          fill="rgba(249,115,22,0.08)"
          stroke="rgba(249,115,22,0.18)"
          stroke-width="1"
        />
        <!-- South America -->
        <path
          d="M220,250 L250,240 L270,260 L280,290 L285,320 L275,350 L260,370 L240,380 L225,370 L220,340 L215,310 L210,280 Z"
          fill="rgba(249,115,22,0.08)"
          stroke="rgba(249,115,22,0.18)"
          stroke-width="1"
        />
        <!-- Europe -->
        <path
          d="M460,80 L500,70 L530,80 L550,90 L540,110 L520,120 L500,130 L480,125 L460,120 L450,100 Z"
          fill="rgba(249,115,22,0.08)"
          stroke="rgba(249,115,22,0.18)"
          stroke-width="1"
        />
        <!-- Africa -->
        <path
          d="M460,160 L500,150 L530,165 L540,190 L545,220 L540,260 L520,290 L500,300 L480,295 L460,280 L450,250 L445,220 L450,190 Z"
          fill="rgba(249,115,22,0.08)"
          stroke="rgba(249,115,22,0.18)"
          stroke-width="1"
        />
        <!-- Asia -->
        <path
          d="M560,60 L620,50 L680,55 L740,60 L780,75 L800,100 L790,130 L770,150 L740,160 L700,165 L660,155 L620,140 L590,125 L570,110 L555,90 Z"
          fill="rgba(249,115,22,0.08)"
          stroke="rgba(249,115,22,0.18)"
          stroke-width="1"
        />
        <!-- India subcontinent -->
        <path
          d="M640,160 L660,155 L680,170 L685,200 L670,220 L650,225 L635,210 L630,185 Z"
          fill="rgba(249,115,22,0.08)"
          stroke="rgba(249,115,22,0.18)"
          stroke-width="1"
        />
        <!-- Australia -->
        <path
          d="M770,280 L820,270 L860,280 L870,300 L860,320 L830,330 L800,325 L775,310 L770,295 Z"
          fill="rgba(249,115,22,0.08)"
          stroke="rgba(249,115,22,0.18)"
          stroke-width="1"
        />
      </svg>

      <!-- Connection lines from dots to center -->
      <template v-for="dot in userDots" :key="'line-' + dot.id">
        <div
          v-if="dot.status === 'running'"
          class="map-line"
          :style="{
            left: `${Math.min(dot.pos.x, 50)}%`,
            top: `${dot.pos.y}%`,
            width: `${Math.abs(dot.pos.x - 50)}%`,
            opacity: 0.3
          }"
        />
      </template>

      <!-- User dots -->
      <div
        v-for="dot in userDots"
        :key="dot.id"
        class="map-dot"
        :class="'map-dot-' + dot.status"
        :style="{
          left: `${dot.pos.x}%`,
          top: `${dot.pos.y}%`
        }"
        @mouseenter="hoveredUser = dot"
        @mouseleave="hoveredUser = null"
        @click="onDotClick(dot)"
      >
        <div class="map-tooltip">
          <div class="font-semibold text-orange-400">
            {{ dot.name }}
          </div>
          <div class="text-stone-400">
            {{ dot.location?.city }}, {{ dot.location?.country }}
          </div>
          <div class="flex items-center gap-1 mt-1">
            <span
              class="status-dot"
              :class="'status-dot-' + dot.status"
              style="width: 6px; height: 6px;"
            />
            <span class="capitalize">{{ dot.status }}</span>
            <span class="text-stone-500 ml-1">:{{ dot.port }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Selected user detail panel -->
    <Transition name="list">
      <div
        v-if="selectedUser"
        class="mt-4 p-3 rounded-lg border border-orange-500/20 bg-stone-900/50"
      >
        <div class="flex items-center justify-between">
          <div>
            <span class="font-semibold text-highlighted">{{ selectedUser.name }}</span>
            <span class="text-xs text-muted ml-2">{{ selectedUser.location?.city }}, {{ selectedUser.location?.country }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="terminal-chip">:{{ selectedUser.port }}</span>
            <UBadge
              :color="selectedUser.status === 'running' ? 'success' : selectedUser.status === 'stopped' ? 'error' : 'neutral'"
              variant="subtle"
              class="capitalize"
            >
              {{ selectedUser.status }}
            </UBadge>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
