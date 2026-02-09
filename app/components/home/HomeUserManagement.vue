<script setup lang="ts">
import type { HoudiniUser, ContainerStatus } from '~/types'

const toast = useToast()

const { data: users, refresh } = await useFetch<HoudiniUser[]>('/api/houdini-users')

const { onRefresh } = useAutoRefresh()
onRefresh(refresh)

const actionLoading = reactive<Record<number, string | null>>({})

function statusColor(status: ContainerStatus) {
  return {
    running: 'success' as const,
    stopped: 'error' as const,
    unknown: 'neutral' as const
  }[status]
}

async function performAction(userId: number, action: string) {
  actionLoading[userId] = action

  try {
    await $fetch('/api/container-action', {
      method: 'POST',
      body: { userId, action }
    })

    toast.add({
      title: `${action.charAt(0).toUpperCase() + action.slice(1)} successful`,
      description: `Action "${action}" completed for user ${userId}.`
    })

    await refresh()
  } catch {
    toast.add({
      title: 'Action failed',
      description: `Could not ${action} container for user ${userId}.`,
      color: 'error'
    })
  } finally {
    actionLoading[userId] = null
  }
}

function getActionItems(user: HoudiniUser) {
  return [[{
    label: 'Start',
    icon: 'i-lucide-play',
    disabled: user.status === 'running' || !!actionLoading[user.id],
    onSelect: () => performAction(user.id, 'start')
  }, {
    label: 'Stop',
    icon: 'i-lucide-square',
    disabled: user.status === 'stopped' || !!actionLoading[user.id],
    onSelect: () => performAction(user.id, 'stop')
  }, {
    label: 'Restart',
    icon: 'i-lucide-rotate-cw',
    disabled: !!actionLoading[user.id],
    onSelect: () => performAction(user.id, 'restart')
  }, {
    label: 'Cookies',
    icon: 'i-lucide-cookie',
    disabled: !!actionLoading[user.id],
    onSelect: () => performAction(user.id, 'cookies')
  }]]
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-semibold text-highlighted section-title">
        User Management
      </h2>
      <div class="flex gap-2">
        <UButton
          label="Export CSV"
          icon="i-lucide-download"
          color="neutral"
          variant="outline"
          size="sm"
        />
        <UButton
          label="Export PDF"
          icon="i-lucide-file-text"
          color="neutral"
          variant="outline"
          size="sm"
        />
      </div>
    </div>

    <div class="glass-card overflow-hidden">
      <TransitionGroup
        name="list"
        tag="div"
      >
        <div
          v-for="user in users"
          :key="user.id"
          class="user-row flex items-center justify-between gap-4 px-4 py-3 border-b border-stone-800/50 last:border-b-0"
        >
          <div class="flex items-center gap-3 flex-1 min-w-0">
            <span
              class="status-dot"
              :class="'status-dot-' + user.status"
            />
            <div class="min-w-0">
              <p class="font-medium text-highlighted truncate">
                {{ user.name }}
              </p>
              <p class="text-xs text-muted">
                {{ user.sessionInfo }}
              </p>
            </div>
          </div>

          <UBadge
            :color="statusColor(user.status)"
            variant="subtle"
            class="capitalize"
          >
            {{ user.status }}
          </UBadge>

          <span class="terminal-chip">:{{ user.port }}</span>

          <span
            v-if="user.location"
            class="text-xs text-muted hidden lg:inline"
          >
            {{ user.location.city }}
          </span>

          <!-- Desktop: inline buttons -->
          <div class="hidden sm:flex gap-1.5">
            <UButton
              label="Start"
              color="success"
              variant="subtle"
              size="xs"
              :disabled="user.status === 'running' || !!actionLoading[user.id]"
              :loading="actionLoading[user.id] === 'start'"
              @click="performAction(user.id, 'start')"
            />
            <UButton
              label="Stop"
              color="error"
              variant="subtle"
              size="xs"
              :disabled="user.status === 'stopped' || !!actionLoading[user.id]"
              :loading="actionLoading[user.id] === 'stop'"
              @click="performAction(user.id, 'stop')"
            />
            <UButton
              label="Restart"
              color="warning"
              variant="subtle"
              size="xs"
              :disabled="!!actionLoading[user.id]"
              :loading="actionLoading[user.id] === 'restart'"
              @click="performAction(user.id, 'restart')"
            />
            <UButton
              label="Cookies"
              color="neutral"
              variant="outline"
              size="xs"
              :disabled="!!actionLoading[user.id]"
              :loading="actionLoading[user.id] === 'cookies'"
              @click="performAction(user.id, 'cookies')"
            />
          </div>

          <!-- Mobile: dropdown -->
          <div class="sm:hidden">
            <UDropdownMenu
              :items="getActionItems(user)"
              :content="{ align: 'end' }"
            >
              <UButton
                icon="i-lucide-ellipsis-vertical"
                color="neutral"
                variant="ghost"
                size="xs"
              />
            </UDropdownMenu>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>
