<script setup lang="ts">
interface Props {
  title: string
  value: string | number
  subtitle?: string
}

defineProps<Props>()
</script>

<template>
  <div class="card">
    <p class="text-sm font-medium text-gray-600 dark:text-gray-300">{{ title }}</p>
    <p class="mt-2 text-3xl font-bold text-gray-900 dark:text-gray-100">{{ value }}</p>
    <p v-if="subtitle" class="mt-1 text-sm text-gray-500 dark:text-gray-300">{{ subtitle }}</p>
  </div>
</template>
