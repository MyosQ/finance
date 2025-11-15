<script setup lang="ts">
import Sidebar from './Sidebar.vue'
import { useTransactionsStore } from '@/stores/transactions'
import { computed } from 'vue'

const store = useTransactionsStore()

const dateRange = computed(() => {
  if (!store.summary.dateRange) return ''
  const start = new Date(store.summary.dateRange.earliest).toLocaleDateString('nb-NO')
  const end = new Date(store.summary.dateRange.latest).toLocaleDateString('nb-NO')
  return `${start} - ${end}`
})
</script>

<template>
  <div class="flex min-h-screen bg-gray-50 dark:bg-gray-900">
    <Sidebar />

    <main class="flex-1 lg:ml-0">
      <!-- Header -->
      <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div class="max-w-7xl mx-auto">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100">
            <slot name="title">Dashboard</slot>
          </h2>
          <p v-if="dateRange" class="text-sm text-gray-600 dark:text-gray-300 mt-1">
            {{ dateRange }}
          </p>
        </div>
      </header>

      <!-- Content -->
      <div class="max-w-7xl mx-auto p-6">
        <slot />
      </div>
    </main>
  </div>
</template>
