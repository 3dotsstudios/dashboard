<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

useSeoMeta({
  title: 'Error',
  description: 'Something went wrong.'
})

useHead({
  htmlAttrs: {
    lang: 'en'
  }
})
</script>

<template>
  <UApp>
    <div class="min-h-screen flex items-center justify-center bg-stone-950 p-4">
      <div class="glass-card max-w-md w-full p-8 text-center">
        <div class="mb-6">
          <UIcon
            name="i-lucide-alert-triangle"
            class="size-16 text-orange-500"
          />
        </div>
        <h1 class="text-6xl font-bold gradient-text mb-3">
          {{ error.statusCode }}
        </h1>
        <p class="text-muted mb-8 text-sm">
          {{ error.message || 'Something went wrong' }}
        </p>
        <UButton
          label="Return to Dashboard"
          color="primary"
          size="lg"
          to="/"
          class="glow-btn"
          @click="clearError({ redirect: '/' })"
        />
      </div>
    </div>
  </UApp>
</template>
