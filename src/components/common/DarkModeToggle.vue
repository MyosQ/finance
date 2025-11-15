<script setup lang="ts">
import { SunIcon, MoonIcon } from '@heroicons/vue/24/outline'
import { useDarkMode } from '@/composables/useDarkMode'

const { isDark, toggleDark } = useDarkMode()
</script>

<template>
  <button
    @click="toggleDark"
    class="p-2 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 min-w-[44px] min-h-[44px] flex items-center justify-center"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    type="button"
  >
    <SunIcon v-if="isDark" class="w-5 h-5 text-gray-600 dark:text-gray-400" aria-hidden="true" />
    <MoonIcon v-else class="w-5 h-5 text-gray-600 dark:text-gray-400" aria-hidden="true" />
  </button>
</template>
