<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  HomeIcon,
  CreditCardIcon,
  ChartBarIcon,
  ArrowsRightLeftIcon,
  TagIcon,
  UserGroupIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/vue/24/outline'
import { ref } from 'vue'
import DarkModeToggle from '@/components/common/DarkModeToggle.vue'

const isOpen = ref(true)

const navigation = [
  { name: 'Overview', to: '/', icon: HomeIcon },
  { name: 'Transactions', to: '/transactions', icon: CreditCardIcon },
  { name: 'Categories', to: '/categories', icon: ChartBarIcon },
  { name: 'Category Mappings', to: '/categories/mappings', icon: TagIcon },
  { name: 'Compare', to: '/compare', icon: ArrowsRightLeftIcon },
  { name: 'Profiles', to: '/profiles', icon: UserGroupIcon }
]

function toggleSidebar() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <!-- Mobile menu button -->
  <button
    @click="toggleSidebar"
    class="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm min-h-[44px] min-w-[44px]"
    aria-label="Toggle menu"
  >
    <Bars3Icon v-if="!isOpen" class="w-6 h-6 text-gray-900 dark:text-gray-100" aria-hidden="true" />
    <XMarkIcon v-else class="w-6 h-6 text-gray-900 dark:text-gray-100" aria-hidden="true" />
  </button>

  <!-- Overlay for mobile -->
  <div
    v-if="isOpen"
    @click="toggleSidebar"
    class="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
    aria-label="Close menu"
    role="button"
    tabindex="0"
    @keydown.enter="toggleSidebar"
    @keydown.space.prevent="toggleSidebar"
  ></div>

  <!-- Sidebar -->
  <aside
    :class="[
      'fixed lg:sticky top-0 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transition-transform duration-300 z-40',
      isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      'w-64'
    ]"
    aria-label="Sidebar"
  >
    <!-- Header -->
    <div class="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
      <h1 class="text-xl font-bold text-gray-900 dark:text-gray-100">Pop Finance</h1>
      <DarkModeToggle />
    </div>

    <!-- Navigation -->
    <nav class="p-4 space-y-1" aria-label="Main navigation">
      <RouterLink
        v-for="item in navigation"
        :key="item.name"
        :to="item.to"
        class="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[44px]"
        active-class="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40"
      >
        <component :is="item.icon" class="w-5 h-5 flex-shrink-0" aria-hidden="true" />
        <span class="font-medium">{{ item.name }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>
