<script setup lang="ts">
defineProps<{
  collapsed?: boolean
}>()
</script>

<template>
  <div
    class="flex items-center gap-2.5 px-2 py-2"
    :class="[collapsed && 'justify-center']"
  >
    <div class="sidebar-brand-icon">
      <UIcon
        name="i-lucide-box"
        class="size-5 text-white shrink-0"
      />
    </div>
    <span
      v-if="!collapsed"
      class="font-bold text-highlighted truncate gradient-text text-lg"
    >
      Houdini
    </span>
  </div>
</template>
