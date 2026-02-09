<script setup lang="ts">
import { h } from 'vue'
import type { TableColumn } from '@nuxt/ui'
import type { HoudiniUser, ContainerStatus } from '~/types'

const UBadge = resolveComponent('UBadge')
const UButton = resolveComponent('UButton')

const toast = useToast()
const table = useTemplateRef('table')

const { data, status, refresh } = await useFetch<HoudiniUser[]>('/api/houdini-users', {
  lazy: true
})

const { onRefresh } = useAutoRefresh()
onRefresh(refresh)

const actionLoading = reactive<Record<number, string | null>>({})

function statusColor(s: ContainerStatus) {
  return {
    running: 'success' as const,
    stopped: 'error' as const,
    unknown: 'neutral' as const
  }[s]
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

const statusFilter = ref('all')

watch(() => statusFilter.value, (newVal) => {
  if (!table?.value?.tableApi) return

  const statusColumn = table.value.tableApi.getColumn('status')
  if (!statusColumn) return

  if (newVal === 'all') {
    statusColumn.setFilterValue(undefined)
  } else {
    statusColumn.setFilterValue(newVal)
  }
})

const nameSearch = computed({
  get: (): string => {
    return (table.value?.tableApi?.getColumn('name')?.getFilterValue() as string) || ''
  },
  set: (value: string) => {
    table.value?.tableApi?.getColumn('name')?.setFilterValue(value || undefined)
  }
})

const columns: TableColumn<HoudiniUser>[] = [
  {
    accessorKey: 'id',
    header: 'ID'
  },
  {
    accessorKey: 'name',
    header: 'Name',
    cell: ({ row }) => {
      return h('div', undefined, [
        h('p', { class: 'font-medium text-highlighted' }, row.original.name),
        h('p', { class: 'text-sm text-muted' }, row.original.sessionInfo)
      ])
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    filterFn: 'equals',
    cell: ({ row }) => {
      const color = statusColor(row.original.status)
      return h('div', { class: 'flex items-center gap-2' }, [
        h('span', { class: `status-dot status-dot-${row.original.status}` }),
        h(UBadge, { class: 'capitalize', variant: 'subtle', color }, () =>
          row.original.status
        )
      ])
    }
  },
  {
    accessorKey: 'port',
    header: 'Port',
    cell: ({ row }) => h('span', { class: 'terminal-chip' }, `:${row.original.port}`)
  },
  {
    id: 'location',
    header: 'Location',
    cell: ({ row }) => {
      const loc = row.original.location
      if (!loc) return h('span', { class: 'text-muted text-xs' }, '-')
      return h('span', { class: 'text-xs text-muted' }, `${loc.city}, ${loc.country}`)
    }
  },
  {
    id: 'actions',
    header: () => h('div', { class: 'text-right' }, 'Actions'),
    cell: ({ row }) => {
      const user = row.original
      const loading = actionLoading[user.id]

      return h('div', { class: 'flex justify-end gap-1' }, [
        h(UButton, {
          label: 'Start',
          color: 'success',
          variant: 'subtle',
          size: 'xs',
          disabled: user.status === 'running' || !!loading,
          loading: loading === 'start',
          onClick: () => performAction(user.id, 'start')
        }),
        h(UButton, {
          label: 'Stop',
          color: 'error',
          variant: 'subtle',
          size: 'xs',
          disabled: user.status === 'stopped' || !!loading,
          loading: loading === 'stop',
          onClick: () => performAction(user.id, 'stop')
        }),
        h(UButton, {
          label: 'Restart',
          color: 'warning',
          variant: 'subtle',
          size: 'xs',
          disabled: !!loading,
          loading: loading === 'restart',
          onClick: () => performAction(user.id, 'restart')
        }),
        h(UButton, {
          label: 'Cookies',
          color: 'neutral',
          variant: 'outline',
          size: 'xs',
          disabled: !!loading,
          loading: loading === 'cookies',
          onClick: () => performAction(user.id, 'cookies')
        })
      ])
    }
  }
]
</script>

<template>
  <UDashboardPanel id="users">
    <template #header>
      <UDashboardNavbar>
        <template #leading>
          <UDashboardSidebarCollapse />
        </template>

        <template #title>
          <span class="gradient-text font-bold">Users</span>
        </template>

        <template #right>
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
        </template>
      </UDashboardNavbar>
    </template>

    <template #body>
      <div class="flex flex-wrap items-center justify-between gap-1.5">
        <UInput
          v-model="nameSearch"
          class="max-w-sm"
          icon="i-lucide-search"
          placeholder="Search users..."
        />

        <USelect
          v-model="statusFilter"
          :items="[
            { label: 'All', value: 'all' },
            { label: 'Running', value: 'running' },
            { label: 'Stopped', value: 'stopped' },
            { label: 'Unknown', value: 'unknown' }
          ]"
          :ui="{ trailingIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200' }"
          placeholder="Filter status"
          class="min-w-28"
        />
      </div>

      <UTable
        ref="table"
        class="shrink-0"
        :data="data"
        :columns="columns"
        :loading="status === 'pending'"
        :ui="{
          base: 'table-fixed border-separate border-spacing-0',
          thead: '[&>tr]:bg-elevated/50 [&>tr]:after:content-none',
          tbody: '[&>tr]:last:[&>td]:border-b-0',
          th: 'py-2 first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
          td: 'border-b border-default'
        }"
      />
    </template>
  </UDashboardPanel>
</template>
